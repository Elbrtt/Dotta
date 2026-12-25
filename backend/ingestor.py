import json
import os
import sqlite3
from pathlib import Path
from time import sleep

import save_to_db

BASE_DIR = Path(__file__).parent
SAMPLE_FILE = Path(os.getenv("EVE_FILE", BASE_DIR.parent / "samples" / "eve.json"))
SCHEMA_FILE = BASE_DIR / "schema.sql"
DB_FILE = Path(os.getenv("DB_FILE", BASE_DIR / "dotta_nids.db"))


def init_db():
    db = sqlite3.connect(DB_FILE)
    db.executescript(SCHEMA_FILE.read_text(encoding="utf-8"))
    return db


def load_state(db):
    row = db.execute(
        "SELECT position, first_line FROM ingest_state WHERE id = 1"
    ).fetchone()
    return row if row else (0, None)


def save_state(db, position, first_line):
    db.execute(
        "INSERT OR REPLACE INTO ingest_state (id,position,first_line) VALUES (1, ?, ?)",
        (position, first_line),
    )


def handle_events(db, data, events_counter):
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

    return events_counter


def count_events(db):
    events_counter = {}
    position, saved_first_line = load_state(db)

    with open(SAMPLE_FILE, "rb") as file:
        first_line = file.readline()

        if (
            first_line != saved_first_line or position > SAMPLE_FILE.stat().st_size
        ):  # check if file changed
            position = 0
        file.seek(position)  # jump to certain byte in the file

        while True:
            line = file.readline()
            if not line.endswith(b"\n"):  # EOF
                break
            events_counter = handle_events(db, json.loads(line), events_counter)
            position = file.tell()

    save_state(
        db, position, first_line
    )  # save last byte position & firstLine into ingest_state table
    db.commit()
    return events_counter


if __name__ == "__main__":
    db = init_db()
    while True:
        try:
            if not SAMPLE_FILE.exists():
                continue

            new_events = count_events(db)
            if new_events:
                print("new:", new_events)
                for t in ["alerts", "dns", "flows", "http", "tls", "stats"]:
                    print(t, db.execute(f"SELECT COUNT(*) FROM {t}").fetchone()[0])

            sleep(1)
        except KeyboardInterrupt:
            print("closing db...")
            db.close()
            break
