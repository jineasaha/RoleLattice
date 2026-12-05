# Phase 0 architecture

The browser reaches Next.js, which will serve the user interface and same-origin API gateway. The Node/Express API owns future business logic, validation, and data access. The API's readiness endpoint checks PostgreSQL, Redis, and the private FastAPI ML service. The worker is a separate process with a Redis connection; no ingestion or processing jobs are registered in Phase 0. Python owns future inference and has no database credentials.

```mermaid
flowchart LR
  Browser --> Web[Next.js web]
  Web --> API[Express API]
  API --> DB[(PostgreSQL and pgvector)]
  API --> Redis[(Redis)]
  API --> ML[FastAPI ML]
  Worker[Node worker] --> Redis
```

`packages/contracts` contains shared Zod response contracts. `db/migrations` starts with the pgvector extension; application tables and domain APIs belong to later phases. Health routes are `/health/live` and `/health/ready` on API and ML, plus `/api/health` on web. Liveness reports process status. Readiness reports dependency availability and returns a safe 503 body on failure.

Local Compose exposes ports for development only. Production requires TLS, restricted internal networking, managed secrets, migration deployment, and independent service credentials. Do not expose PostgreSQL, Redis, or ML directly in production.

## Decisions

- npm workspaces keep TypeScript packages simple without introducing an additional build orchestrator.
- API dependency checks use bounded timeouts; readiness failures never expose connection details to clients.
- Worker and API are separate processes so later jobs cannot block HTTP requests.
- The web shell contains no mock listings or claims about live functionality.
- The first CI workflow runs the TypeScript and Python static checks, tests, and web build. Compose smoke checks remain a local gate until the runtime is available for verification.
