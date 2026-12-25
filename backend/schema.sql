CREATE TABLE IF NOT EXISTS alerts (
  id INTEGER PRIMARY KEY,
  ts TEXT NOT NULL, flow_id INTEGER,
  src_ip TEXT, src_port INTEGER, dest_ip TEXT, dest_port INTEGER,
  proto TEXT, app_proto TEXT,
  sid INTEGER, signature TEXT, category TEXT, severity INTEGER, action TEXT,
  raw TEXT
);
CREATE TABLE IF NOT EXISTS flows (
  id INTEGER PRIMARY KEY,
  ts TEXT NOT NULL, flow_id INTEGER,
  src_ip TEXT, src_port INTEGER, dest_ip TEXT, dest_port INTEGER,
  proto TEXT, app_proto TEXT,
  bytes_out INTEGER, bytes_in INTEGER, state TEXT
);
CREATE TABLE IF NOT EXISTS dns (
  id INTEGER PRIMARY KEY,
  ts TEXT NOT NULL, flow_id INTEGER, src_ip TEXT,
  rrname TEXT, rrtype TEXT, rcode TEXT, answers TEXT
);
CREATE TABLE IF NOT EXISTS http (
  id INTEGER PRIMARY KEY,
  ts TEXT NOT NULL, flow_id INTEGER, src_ip TEXT,
  hostname TEXT, url TEXT, method TEXT, status INTEGER, user_agent TEXT
);
CREATE TABLE IF NOT EXISTS tls (
  id INTEGER PRIMARY KEY,
  ts TEXT NOT NULL, flow_id INTEGER, src_ip TEXT,
  sni TEXT, version TEXT
);
CREATE TABLE IF NOT EXISTS stats (
  id INTEGER PRIMARY KEY,
  ts TEXT NOT NULL, uptime INTEGER,
  packets INTEGER, drops INTEGER, rules_loaded INTEGER
);
CREATE INDEX IF NOT EXISTS idx_alerts_ts ON alerts(ts);
CREATE INDEX IF NOT EXISTS idx_alerts_flow ON alerts(flow_id);

CREATE TABLE IF NOT EXISTS ingest_state(
    id INTEGER PRIMARY KEY,
    position INTEGER NOT NULL,
    first_line BLOB
)
