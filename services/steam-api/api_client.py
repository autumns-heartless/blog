"""Synchronous public Steam chart client; no login or stored snapshots."""
import json
import warnings

import requests

__all__ = ["get_most_played", "get_most_played_snapshot"]
_BASE = "https://api.steampowered.com/"
_TIMEOUT = (5, 20)


def _integer(value: object, field: str, minimum: int = 0) -> int:
    if type(value) is not int or value < minimum:
        raise ValueError(f"Steam {field} must be an integer >= {minimum}")
    return value


def _get(session: requests.Session, endpoint: str, params: dict) -> dict:
    response = session.get(_BASE + endpoint, params=params, timeout=_TIMEOUT)
    response.raise_for_status()
    body = response.json()
    if not isinstance(body, dict) or not isinstance(body.get("response"), dict):
        raise ValueError("Invalid Steam response envelope")
    return body["response"]


def _chart(session: requests.Session) -> dict:
    return _get(session, "ISteamChartsService/GetGamesByConcurrentPlayers/v1/", {"format": "json"})


def _metadata(session: requests.Session, appids: list[int]) -> dict:
    payload = {"ids": [{"appid": appid} for appid in appids],
               "context": {"language": "schinese", "country_code": "CN"},
               "data_request": {"include_assets": True}}
    body = _get(session, "IStoreBrowseService/GetItems/v1/",
                {"input_json": json.dumps(payload, separators=(",", ":"))})
    items = body.get("store_items")
    if not isinstance(items, list):
        raise ValueError("Invalid Steam metadata list")
    result = {}
    for item in items:
        if not isinstance(item, dict):
            raise ValueError("Invalid Steam metadata item")
        appid = _integer(item.get("appid", item.get("id")), "metadata appid", 1)
        if item.get("success") == 1:
            result[appid] = item
    return result


def _image(item: dict) -> str | None:
    assets = item.get("assets")
    if not isinstance(assets, dict):
        return None
    template = assets.get("asset_url_format")
    filename = assets.get("small_capsule") or assets.get("header")
    if not isinstance(template, str) or not isinstance(filename, str) or "${FILENAME}" not in template:
        return None
    path = template.replace("${FILENAME}", filename)
    if path.startswith("https://"):
        return path
    return "https://shared.fastly.steamstatic.com/store_item_assets/" + path.lstrip("/")


def get_most_played_snapshot(limit: int = 100) -> dict:
    """Return Steam's Unix last_update and global ranks with CN/schinese metadata.

    Chart transport/shape errors propagate. Optional metadata errors emit a warning
    and leave name/image null, preserving the live chart.
    """
    if type(limit) is not int:
        raise TypeError("limit must be an integer (bool is not accepted)")
    if not 1 <= limit <= 100:
        raise ValueError("limit must be between 1 and 100")
    with requests.Session() as session:
        chart = _chart(session)
        last_update = _integer(chart.get("last_update"), "last_update", 1)
        ranks = chart.get("ranks")
        if not isinstance(ranks, list) or not limit <= len(ranks) <= 100:
            raise ValueError("Invalid or incomplete Steam ranks")
        games = []
        for row in ranks:
            if not isinstance(row, dict):
                raise ValueError("Invalid Steam rank item")
            games.append({"rank": _integer(row.get("rank"), "rank", 1),
                          "appid": _integer(row.get("appid"), "appid", 1),
                          "name": None,
                          "current_players": _integer(row.get("concurrent_in_game"), "concurrent_in_game"),
                          "peak_players": _integer(row.get("peak_in_game"), "peak_in_game"),
                          "url": f"https://store.steampowered.com/app/{row['appid']}/?l=schinese&cc=CN",
                          "image": None})
        games.sort(key=lambda game: game["rank"])
        if [g["rank"] for g in games] != list(range(1, len(games) + 1)) or len({g['appid'] for g in games}) != len(games):
            raise ValueError("Duplicate or missing Steam ranks/appids")
        games = games[:limit]
        try:
            metadata = _metadata(session, [g["appid"] for g in games])
        except (requests.RequestException, ValueError) as exc:
            warnings.warn(f"Steam optional metadata unavailable: {exc}", RuntimeWarning)
            metadata = {}
        for game in games:
            item = metadata.get(game["appid"], {})
            name = item.get("name")
            game["name"] = name if isinstance(name, str) and name else None
            game["image"] = _image(item)
        return {"last_update": last_update, "games": games}


def get_most_played(limit: int = 100) -> list[dict]:
    """Return the first limit Steam chart entries synchronously."""
    return get_most_played_snapshot(limit)["games"]


if __name__ == "__main__":
    print(json.dumps(get_most_played_snapshot(10), ensure_ascii=False, indent=2))
