"""FastAPI wrapper around the unmodified rae-generated synchronous client."""
from datetime import datetime, timezone
import logging
import threading
import time
from typing import Annotated

from fastapi import FastAPI, HTTPException, Query, Response
from pydantic import BaseModel, Field

from api_client import get_most_played_snapshot

CACHE_SECONDS = 60
STALE_SECONDS = 600
logger = logging.getLogger(__name__)
app = FastAPI(title="Steam Most Played API", version="1.0.0")
_lock = threading.Lock()
_snapshot = None
_cached_at = 0.0


class Game(BaseModel):
    rank: int = Field(ge=1, strict=True)
    appid: int = Field(ge=1, strict=True)
    name: str | None
    current_players: int = Field(ge=0, strict=True)
    peak_players: int = Field(ge=0, strict=True)
    url: str
    image: str | None


class Leaderboard(BaseModel):
    count: int
    data: list[Game]
    updated_at: datetime
    fetched_at: datetime
    stale: bool
    metadata_incomplete: bool
    refresh_interval_seconds: int = CACHE_SECONDS


@app.get("/healthz")
def health():
    # Health checks must not make Steam requests or mask an upstream outage.
    return {"status": "ok"}


@app.get("/api/steam/mostplayed", response_model=Leaderboard)
def mostplayed(
    response: Response,
    limit: Annotated[str, Query(pattern=r"^(?:[1-9]|[1-9]\d|100)$")] = "100",
):
    global _snapshot, _cached_at
    response.headers["Cache-Control"] = "no-store"
    stale = False
    with _lock:
        age = time.monotonic() - _cached_at
        if _snapshot is None or age >= CACHE_SECONDS:
            try:
                source = get_most_played_snapshot(100)
                games = [Game.model_validate(game) for game in source["games"]]
                if len(games) != 100:
                    raise ValueError("Steam returned an incomplete top 100")
                _snapshot = {
                    "data": games,
                    "updated_at": datetime.fromtimestamp(source["last_update"], timezone.utc),
                    "fetched_at": datetime.now(timezone.utc),
                }
                _cached_at = time.monotonic()
            except Exception:
                logger.exception("Unable to refresh the Steam chart")
                # shortcut: memory-only fallback; a restart requires a fresh Steam response.
                if _snapshot is None or time.monotonic() - _cached_at > STALE_SECONDS:
                    raise HTTPException(502, "暂时无法获取 Steam 榜单，请稍后重试") from None
                stale = True
        games = _snapshot["data"][:int(limit)]
        return Leaderboard(
            count=len(games), data=games,
            updated_at=_snapshot["updated_at"], fetched_at=_snapshot["fetched_at"],
            stale=stale, metadata_incomplete=any(not game.name for game in games),
        )
