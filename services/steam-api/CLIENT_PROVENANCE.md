# Public Steam most-played Python client

Synchronous Python 3.10+ client using requests only. No login, API key, copied cookies, tokens, configuration, server, scheduler, or persistent cache. All counts are fetched live from Steam on each call. No Codex configuration or other projects were accessed.

Run from this output directory in PowerShell (the .venv is already installed):

```powershell
uv venv .venv
uv pip install --python .venv\Scripts\python.exe -r requirements.txt
.venv\Scripts\python.exe example_usage.py
.venv\Scripts\python.exe api_client.py
.venv\Scripts\python.exe verify_client.py
```

Actual installation commands in this run were `uv venv .venv` and `uv pip install --python .venv\Scripts\python.exe requests`; requests 2.34.2 was installed. The requirements command above reproduces the declared dependency installation. Activation is unnecessary.

```python
from api_client import get_most_played, get_most_played_snapshot

games = get_most_played(limit=10)
snapshot = get_most_played_snapshot(100)
print(snapshot['last_update'])  # Unix seconds supplied by Steam
```

These are the two public functions. Both accept only integers 1..100, rejecting bool. Snapshot returns `{"last_update": int, "games": list[dict]}`. get_most_played calls the snapshot function and returns its games. Entries contain rank, appid, name, current_players, peak_players, url, image. Missing metadata remains null. Names come from the real batch response; untranslated Steam names remain untranslated. The chart is global; CN affects metadata context, not rank scope.

## Endpoint provenance

The browser first navigated to https://store.steampowered.com/charts/mostplayed/ without login. The ordinary document rendered Simplified Chinese with HK store context. `window.SSR.renderContext.queryData` contained the `ChartsMostPlayedByConcurrent` query with `rgRanks`: nRank, itemKey.appid, nConcurrentInGame, nPeakInGame. These were server-rendered data, not an observed standalone chart API request. The first ten SSR counts matched the successful JSON probe.

Ordinary browser traffic request 352 called `https://store.steampowered.com/um/StoreBrowse/GetItems/?input_protobuf_encoded=...` (200, binary protobuf response). Its encoded request contained batched appids, schinese/HK context and an assets data request. The binary response was inspected via the browser response-body capture (saved as octetstream); generated code avoids needing a protobuf dependency.

The following were explicit browser fetch probes, not natural page requests:

- `GET https://api.steampowered.com/ISteamChartsService/GetGamesByConcurrentPlayers/v1/?format=json` returned 200 JSON with response.last_update and response.ranks. The client maps rank/appid/concurrent_in_game/peak_in_game directly, without synthesizing rank or timestamps.
- Adding input_json to the store /um/StoreBrowse/GetItems/ route, with and without format=json, returned 400. Adding /v1/ to that store route redirected to store HTML and was unsuitable.
- `GET https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=...` returned 200 JSON with response.store_items. Payload: `{"ids":[{"appid":570},{"appid":431960}],"context":{"language":"schinese","country_code":"CN"},"data_request":{"include_assets":true}}`. The client sends the requested chart appids in one batch. Verified localized name: Wallpaper Engine：壁纸引擎; returned pricing also confirmed CN context (CNY).

Images use Steam's assets.asset_url_format, replacing `${FILENAME}` with small_capsule (or header). Relative templates use Steam's shared.fastly.steamstatic.com/store_item_assets CDN base. The first resulting image returned HTTP 200 with an image content type during verification. App links are canonical appid links with schinese/CN query context.

## Validation and limitations

All requests use a requests.Session with connection/read timeouts of 5/20 seconds and raise_for_status. Chart envelopes, rank continuity, unique appids, timestamp, and nonnegative integer counts are validated. Chart transport, HTTP, JSON, and shape errors propagate for the caller to map to 502. Metadata is optional: request/shape failures emit RuntimeWarning and yield null names/images while retaining actual chart ranks. Individual missing metadata never invents names. No retries, saved example fallback, auth refresh, or bypass is needed. Steam can change its public undocumented endpoints or apply rate limits; callers should control polling.

`example_usage.py` printed the actual first ten games. `verify_client.py` called get_most_played(limit=10) directly, checked length and integer counts/ranks, compared two actual snapshots and the intervening direct result when timestamps matched, checked the default 100 entries, rejected seven invalid limits, and tested optional metadata failure. Both snapshot timestamps were 1796899832 and rank/appid/count projections matched. First entry: Counter-Strike 2, appid 730, current 697882, peak 1249570. A separate raw HTTP chart request returned 200 and agreed with the first count. `api_client.py` also executed successfully. See verification_evidence.json for the observed results; it is never used by the runtime client.

Only capture/client generation was performed in this run. Installation of rae, Codex configuration, and FastAPI wrapping are outside this run's requested scope.
