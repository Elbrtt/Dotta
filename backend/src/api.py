import json
import os
import sqlite3
from pathlib import Path
from struct import pack

from fastapi import FastAPI, HTTPException, Query

BASE_DIR = Path(__file__).parent.parent
DB_FILE = Path(os.getenv("DB_FILE", BASE_DIR / "dotta_nids.db"))
app = FastAPI()


def query(sql, params=()):
    db = sqlite3.connect(DB_FILE.as_uri() + "?mode=ro", uri=True)
    db.row_factory = sqlite3.Row
    try:
        rows = db.execute(sql, params).fetchall()
    finally:
        db.close()
    return [dict(row) for row in rows]


@app.get("/api/alerts")
def get_alerts(
    limit: int = Query(50, ge=1, le=500),
    severity: int | None = None,
    src_ip: str | None = None,
    sid: int | None = None,
    proto: str | None = None,
    category: str | None = None,
):
    conditions = []
    params = []

    for column, value in [
        ("severity", severity),
        ("src_ip", src_ip),
        ("sid", sid),
        ("proto", proto),
        ("category", category),
    ]:
        if value is not None:
            conditions.append(f"{column} = ?")
            params.append(value)

    where = "WHERE " + " AND ".join(conditions) if conditions else ""

    return query(
        f"""
        SELECT id, ts, flow_id, src_ip, src_port, dest_ip, dest_port,
                proto, app_proto, sid, signature, category, severity, action
        FROM alerts
        {where}
        ORDER BY id DESC
        LIMIT ?;
        """,
        (*params, limit),
    )


@app.get("/api/alerts/{alert_id}")
def get_alerts_id(alert_id: int):
    rows = query("SELECT * FROM alerts WHERE id=?;", (alert_id,))

    if not rows:
        raise HTTPException(status_code=404, detail="alert not found")
    alert = rows[0]
    alert["raw"] = json.loads(alert["raw"])
    return alert


@app.get("/api/flows")
def get_flow(limit: int = Query(50, ge=1, le=500)):
    return query("SELECT * FROM flows ORDER BY id DESC LIMIT ?;", (limit,))


@app.get("/api/dns")
def get_dns(limit: int = Query(50, ge=1, le=500)):
    rows = query("SELECT * FROM dns ORDER BY id DESC LIMIT ?;", (limit,))

    for row in rows:
        row["answers"] = json.loads(row["answers"])

    return rows


@app.get("/api/http")
def get_http(limit: int = Query(50, ge=1, le=500)):
    return query("SELECT * FROM http ORDER BY id DESC LIMIT ?;", (limit,))


@app.get("/api/stats/latest")
def get_latest_stat():
    rows = query("SELECT * FROM stats ORDER BY id DESC LIMIT 2;")
    if not rows:
        raise HTTPException(status_code=404, detail="no stats yet")
    latest = rows[0]
    latest["pps"] = None

    if len(rows) == 2:
        seconds = latest["uptime"] - rows[1]["uptime"]
        packets = latest["packets"] - rows[1]["packets"]

        if seconds > 0 and packets >= 0:
            latest["pps"] = round(packets / seconds, 1)

    return latest


@app.get("/api/summary")
def get_summary():
    total = query("SELECT COUNT(*) AS total FROM alerts")
    severity = query("""
        SELECT severity, COUNT(*) AS total
        FROM alerts
        GROUP BY severity
        ORDER BY severity
    """)
    top_signatures = query("""
        SELECT signature, COUNT(*) AS total
        FROM alerts
        GROUP BY signature
        ORDER BY total DESC
        LIMIT 4
    """)
    top_hosts = query("""
        SELECT src_ip, COUNT(*) AS total
        FROM alerts
        GROUP BY src_ip
        ORDER BY total DESC
        LIMIT 5
    """)

    categories = query("""
        SELECT category, COUNT(*) AS total
        FROM alerts
        GROUP BY category
        ORDER BY total DESC
    """)

    alert_protocols = query("""
        SELECT proto, COUNT(*) AS total
        FROM alerts
        GROUP BY proto
        ORDER BY total DESC
    """)

    traffic_protocols = query("""
        SELECT proto, COUNT(*) AS total
        FROM flows
        GROUP BY proto
        ORDER BY total DESC
    """)

    alerts_per_hour = query("""
        SELECT substr(ts,1,13) AS hour ,COUNT(*) AS total
        FROM alerts
        GROUP BY hour
        ORDER by hour
    """)
    return {
        "total_alerts": total[0]["total"],
        "severity": severity,
        "top_signatures": top_signatures,
        "top_hosts": top_hosts,
        "categories": categories,
        "alert_protocols": alert_protocols,
        "traffic_protocols": traffic_protocols,
        "alerts_per_hour": alerts_per_hour,
    }


@app.get("/api/rules")
def get_rules():
    return query(
        """SELECT sid,signature,severity, COUNT(*) AS total, MAX(ts) AS last_seen
            FROM alerts GROUP by sid
            ORDER BY total DESC
        """
    )
