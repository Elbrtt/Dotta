import json
import sqlite3
from pathlib import Path

import save_to_db

BASE_DIR = Path(__file__).parent
SAMPLE_FILE = BASE_DIR.parent / "samples" / "eve.json"
SCHEMA_FILE = BASE_DIR / "schema.sql"
DB_FILE = BASE_DIR / "dotta_nids.db"


def init_db():
    db = sqlite3.connect(DB_FILE)
    db.executescript(SCHEMA_FILE.read_text(encoding="utf-8"))
    return db


def count_events(db):
    events_counter = {}
    with open(SAMPLE_FILE, "r", encoding="utf-8") as file:
        for item in file:
            data = json.loads(item)
            if events_counter.get(data["event_type"], None) == None:
                events_counter.setdefault(data["event_type"], 1)
            else:
                events_counter[data["event_type"]] += 1

            if data["event_type"] == "alert":
                save_to_db.save_alert(db, data)
            elif data["event_type"] == "dns" and data["dns"]["type"] == "answer":
                save_to_db.save_dns(db, data)
            elif data["event_type"] == "flow" and data["proto"] != "IPv6-ICMP":
                save_to_db.save_flow(db, data)
            elif data["event_type"] == "http":
                save_to_db.save_http(db, data)
            elif data["event_type"] == "tls":
                save_to_db.save_tls(db, data)
            elif data["event_type"] == "stats":
                save_to_db.save_stats(db, data)

    db.commit()
    return events_counter


if __name__ == "__main__":
    db = init_db()
    print(count_events(db))
    tables = db.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()

    print(
        db.execute("SELECT severity, COUNT(*) FROM alerts GROUP BY severity").fetchall()
    )
    print(tables)
    for t in ["alerts", "dns", "flows", "http", "tls", "stats"]:
        print(t, db.execute(f"SELECT COUNT(*) FROM {t}").fetchone()[0])
    db.close()
