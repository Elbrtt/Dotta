import sqlite3
from pathlib import Path

from fastapi import FastAPI

BASE_DIR = Path(__file__).parent.parent
DB_FILE = BASE_DIR / "dotta_nids.db"
app = FastAPI()


def query(sql, params=()):
    db = sqlite3.connect(DB_FILE.as_uri() + "?mode=ro", uri=True)
    db.row_factory = sqlite3.Row
    rows = db.execute(sql, params).fetchall()
    db.close()
    return [dict(row) for row in rows]


@app.get("/api/alerts")
def get_alerts(limit: int = 50):

    return query("SELECT * FROM alerts ORDER BY id DESC LIMIT ?;", (limit,))


@app.get("/api/alerts/{id}")
def get_alerts_id(id: int):

    return query(
        "SELECT * FROM alerts WHERE id=?;",
        (id,),
    )


@app.get("/api/flows")
def get_flow(limit: int = 50):
    return query("SELECT * FROM flows ORDER BY id DESC LIMIT ?;", (limit,))


@app.get("/api/dns")
def get_dns(limit: int = 50):
    return query("SELECT * FROM dns ORDER BY id DESC LIMIT ?;", (limit,))


@app.get("/api/http")
def get_http(limit: int = 50):
    return query("SELECT * FROM http ORDER BY id DESC LIMIT ?;", (limit,))


@app.get("/api/stats/latest")
def get_latest_stat():
    return query("SELECT * FROM stats ORDER BY id DESC LIMIT 1;")


@app.get("/api/summary")
def get_summary():
    pass


@app.get("/api/rules")
def get_rules():
    pass
