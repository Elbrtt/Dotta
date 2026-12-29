<h1 align="center">
  <img src="https://github.com/user-attachments/assets/37824981-a141-4e24-980a-30bd56c9bc62" width="40" height="40" align="absmiddle" alt="Dotta icon">
  Dotta
</h1>
<p align="center">A small Network Intrusion Detection System lab built with Suricata and Docker.</p>

<p align="center">Dotta watches the traffic of a simulated host, detects events with Suricata, stores them in SQLite and shows them in a web dashboard.</p>

## Architecture
<img width="2109" height="1190" alt="dotta_architecture excalidraw" src="https://github.com/user-attachments/assets/37090b8e-70c3-4215-8beb-7061d518276f" />

All traffic from the `host` container goes through `suricata`, which works as its gateway (routing and NAT) and as a passive IDS. It does not block anything.

1. Suricata writes events to `eve.json`.
2. The ingestor reads new lines and saves them to SQLite.
3. FastAPI serves the data.
4. The React dashboard displays it.

| Service | Role |
|---|---|
| `suricata` | Gateway and IDS |
| `host` | Ubuntu 24.04 traffic simulator (`172.30.0.10`) |
| `ingestor` | Loads `eve.json` into SQLite (no network access) |
| `api` | FastAPI backend |
| `frontend` | React + TypeScript dashboard served by Nginx |

## Screenshots

### Overview
<img width="1920" height="1080" alt="Screenshot 2026-12-29 121155" src="https://github.com/user-attachments/assets/d625e46b-cb04-48f9-ba22-cc23ac4d2ebc" />

### Monitor
<img width="1920" height="1080" alt="Screenshot 2026-12-29 113917" src="https://github.com/user-attachments/assets/95c18760-ed66-413d-b867-41b776dbd1b4" />
<br></br>
<img width="1920" height="1080" alt="Screenshot 2026-12-29 113946" src="https://github.com/user-attachments/assets/adcf9fbf-68e6-4afd-b770-edeea34db3fa" />

### Filter
<img width="1920" height="1080" alt="Screenshot 2026-12-29 121255" src="https://github.com/user-attachments/assets/3c2f17e4-2f86-4f58-922c-f1f36e733f9b" />

## Features

- Overview with findings, key numbers, alerts per hour and top lists.
- Alert table with filters, facets and search.
- Alert detail with raw event, rule, flow and related alerts.
- Flow, DNS, HTTP, host, sensor and rule panels.

## Running The Project

### Requirements

- Docker Desktop (WSL2 on Windows) or Docker Engine with Compose
- Internet connection

### Run

From the project root:

```bash
docker compose up -d --build
```

| Page | Address |
|---|---|
| Dashboard | http://localhost:7272 |
| API documentation | http://localhost:8080/docs |

### Stop

```bash
docker compose down       # keeps the data
docker compose down -v    # deletes logs and database
```

## Traffic simulation

The `host` container starts `simulate.sh` automatically. It sends light, randomly spaced traffic and stops after 2 hours (`MAX_HOURS`):

- HTTP and HTTPS requests to `example.com`, `example.org` and `example.net`
- Ping and a `.top` DNS query to `1.1.1.1`
- A request with a test user-agent

This uses your real internet connection. Check your network rules before running it on a campus or office network.

To run without the simulation, add this to the `host` service in `compose.yaml`:

```yaml
    command: ["sleep", "infinity"]
```

To generate a short burst of traffic manually:

```bash
docker compose exec host bash /scripts/traffic.sh
```

To follow the logs:

```bash
docker compose logs -f host ingestor
```

## Detection rules

The lab rules are in `suricata/local.rules`:

| Rule | Severity |
|---|---|
| Suspicious tool user-agent | 1 |
| DNS query to a `.top` domain | 2 |
| curl user-agent | 3 |
| TLS SNI `example.com` | 3 |
| ICMP echo request | 3 |

After changing the rules, run `docker compose up -d --build suricata` and `docker compose restart api`.

## Project structure

```
Dotta/
├── backend/        FastAPI, ingestor, database schema
├── frontend/       React dashboard
├── host/           Traffic simulator
├── suricata/       IDS configuration and rules
└── compose.yaml    main project orchestrator
```

## Limitations

- **No log rotation or data retention.** `eve.json` and the database keep growing. Run `docker compose down -v` to start clean.
- No authentication. The ports are bound to `127.0.0.1` only, so do not expose them.
- Detection is limited to the lab rules. Suricata only alerts and never blocks.
- The content of HTTPS traffic is encrypted and cannot be inspected.
- Dashboard totals cover all stored data. There is no time range filter.
- Flows appear only after a connection closes or times out.
- Host names in the dashboard are hardcoded.
- Tested with Docker Desktop on WSL2. Native Linux has not been tested.
- If the dashboard returns 502 after rebuilding `api`, run `docker compose restart frontend`.
