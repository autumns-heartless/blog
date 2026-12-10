"""Print ten actual live Steam games."""
import json
import sys
from api_client import get_most_played_snapshot

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    print(json.dumps(get_most_played_snapshot(10), ensure_ascii=False, indent=2))
