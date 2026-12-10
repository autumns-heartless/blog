import copy
from concurrent.futures import ThreadPoolExecutor
import unittest
from unittest.mock import patch

from fastapi.testclient import TestClient
import server


def snapshot():
    return {"last_update": 1796899832, "games": [
        {"rank": rank, "appid": rank + 1000, "name": None if rank == 2 else f"Game {rank}",
         "current_players": 1000 - rank, "peak_players": 2000 - rank,
         "url": f"https://store.steampowered.com/app/{rank + 1000}/", "image": None}
        for rank in range(1, 101)
    ]}


class ServerTests(unittest.TestCase):
    def setUp(self):
        server._snapshot = None
        server._cached_at = 0.0
        self.client = TestClient(server.app)
        self.clock = self.enterContext(patch("server.time.monotonic", return_value=1000))
        self.fetch = self.enterContext(patch("server.get_most_played_snapshot", return_value=snapshot()))
        self.enterContext(patch.object(server.logger, "exception"))

    def test_contract_cache_and_limits(self):
        response = self.client.get("/api/steam/mostplayed?limit=10")
        self.assertEqual(response.status_code, 200)
        body = response.json()
        self.assertEqual(body["count"], 10)
        self.assertEqual(len(body["data"]), 10)
        self.assertEqual(body["data"][0]["current_players"], 999)
        self.assertTrue(body["metadata_incomplete"])
        self.assertFalse(body["stale"])
        self.assertEqual(response.headers["cache-control"], "no-store")
        self.assertEqual(self.client.get("/api/steam/mostplayed").json()["count"], 100)
        self.fetch.assert_called_once_with(100)
        self.clock.return_value += 61
        self.client.get("/api/steam/mostplayed")
        self.assertEqual(self.fetch.call_count, 2)

    def test_stale_fallback_keeps_original_timestamps_and_expires(self):
        before = self.client.get("/api/steam/mostplayed").json()
        self.fetch.side_effect = OSError("Steam offline")
        self.clock.return_value += 61
        after = self.client.get("/api/steam/mostplayed").json()
        self.assertTrue(after["stale"])
        self.assertEqual(after["updated_at"], before["updated_at"])
        self.assertEqual(after["fetched_at"], before["fetched_at"])
        self.assertEqual(after["data"], before["data"])
        self.clock.return_value += 600
        self.assertEqual(self.client.get("/api/steam/mostplayed").status_code, 502)

    def test_cold_failure_and_invalid_data_return_502(self):
        self.fetch.side_effect = OSError("offline")
        self.assertEqual(self.client.get("/api/steam/mostplayed").status_code, 502)
        self.fetch.side_effect = None
        bad = copy.deepcopy(snapshot())
        bad["games"][0]["current_players"] = "not a number"
        self.fetch.return_value = bad
        self.assertEqual(self.client.get("/api/steam/mostplayed").status_code, 502)
        self.assertIsNone(server._snapshot)

    def test_invalid_limits_and_health_do_not_call_steam(self):
        for value in ["0", "101", "-1", "1.5", "1e2", "true", ""]:
            self.assertEqual(self.client.get("/api/steam/mostplayed", params={"limit": value}).status_code, 422)
        self.assertEqual(self.client.post("/api/steam/mostplayed").status_code, 405)
        self.assertEqual(self.client.get("/healthz").json(), {"status": "ok"})
        self.fetch.assert_not_called()

    def test_parallel_requests_share_one_refresh(self):
        with ThreadPoolExecutor(max_workers=5) as executor:
            results = list(executor.map(lambda _: self.client.get("/api/steam/mostplayed?limit=1"), range(5)))
        self.assertTrue(all(result.status_code == 200 for result in results))
        self.fetch.assert_called_once_with(100)


if __name__ == "__main__":
    unittest.main()
