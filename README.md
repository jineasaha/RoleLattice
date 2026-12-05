# RoleLattice

Phase 0 foundation for a candidate-focused job discovery platform. The current web page is a setup preview; there is no job catalog, authentication, or recommendation feature yet.

## Prerequisites

- Docker Desktop with Compose, or Node.js 22, Python 3.10+, PostgreSQL 16 with pgvector, and Redis 7.
- npm 10+ for local development.

## Start with Docker Compose

1. Copy `.env.example` to `.env` and replace `POSTGRES_PASSWORD` with a local secret. If the password contains URL-reserved characters, URL-encode it in `DATABASE_URL` for host development.
2. Run `docker compose up --build -d`.
3. Check `http://localhost:3000`, `http://localhost:3000/api/health`, `http://localhost:4000/health/ready`, and `http://localhost:8000/health/ready`.
4. Run `docker compose ps` and confirm PostgreSQL, Redis, ML, API, and web are healthy. The worker logs should report its Redis connection ready.
5. Run `npm run smoke` to check the web-to-API path and API-to-database, Redis, and ML readiness.

`docker compose down` stops the stack; the PostgreSQL volume retains data. The pgvector extension initializes on a fresh database volume.

## Local checks

Run `npm install`, then `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`, and `npm run build`. For Python, create a virtual environment under `services/ml`, install `requirements.txt`, then run `python -m pytest` and `ruff check .` from `services/ml`.

See [architecture](docs/ARCHITECTURE.md) and [progress](docs/PROGRESS.md). The product specification is `RoleLattice_Product_and_Engineering_Blueprint.docx`.
