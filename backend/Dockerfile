FROM astral/uv:python3.12-bookworm-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app
COPY pyproject.toml uv.lock ./
RUN uv sync --locked --no-dev

COPY ingestor.py save_to_db.py schema.sql ./
COPY src ./src

EXPOSE 8080
CMD ["uv","run","--no-sync","uvicorn","src.api:app","--host","0.0.0.0","--port","8080"]
