# RoleLattice architecture

The Next.js application serves the landing and auth pages. Browser auth requests go to same-origin `/api/v1/auth/*` routes, which forward to Express. Express validates inputs, handles account logic, and owns the PostgreSQL auth tables. Redis backs auth rate limits. Mailpit catches local verification and reset emails. The existing FastAPI ML and worker services remain available but have no auth or discovery work yet.

```mermaid
flowchart LR
  Browser --> Web[Next.js web]
  Web --> API[Express API]
  API --> DB[(PostgreSQL and pgvector)]
  API --> Redis[(Redis)]
  API --> Mail[SMTP / Mailpit]
  API --> ML[FastAPI ML]
  Worker[Node worker] --> Redis
```

## Authentication

We use a self-hosted email/password flow so local Compose works without a managed auth account. This replaces the blueprint's suggested managed provider for this phase; provider integration can be reconsidered before production deployment. PostgreSQL stores password hashes, email verification/reset token hashes, and session token hashes. Passwords use Node `scrypt` with random salts. Verification links expire after 30 minutes, reset links after 20 minutes, and sessions after 30 days. Tokens are one-time where applicable. Password reset revokes existing sessions. The browser receives an opaque `HttpOnly`, `SameSite=Lax` cookie (`Secure` and `__Host-` prefixed when `NODE_ENV=production`). Auth writes require the configured `WEB_ORIGIN`; Redis limits repeated requests. Missing accounts receive generic signup/reset responses to reduce account enumeration.

The web proxy only forwards known auth actions and propagates the session cookie. It does not expose the API's internal URL to browser code. There is no profile or role authorization system yet; the protected onboarding placeholder checks the current session. Full server-side authorization must be added to each future private resource.

| Method | Path suffix under `/api/v1/auth/` | Purpose                                                    |
| ------ | --------------------------------- | ---------------------------------------------------------- |
| POST   | `sign-up`                         | Register and send verification email; generic 202 response |
| POST   | `resend-verification`             | Send a new verification link when needed                   |
| POST   | `verify-email`                    | Consume verification token                                 |
| POST   | `sign-in`                         | Create session cookie                                      |
| GET    | `me`                              | Read the current user's ID and email                       |
| POST   | `sign-out`                        | Revoke current session                                     |
| POST   | `forgot-password`                 | Send reset email; generic 202 response                     |
| POST   | `reset-password`                  | Consume reset token and revoke sessions                    |

All routes return structured JSON errors with a stable `code` and readable `message`; validation responses include `fieldErrors`. Auth responses disable caching. Local email delivery uses Mailpit at <http://localhost:8025>. Production requires a real SMTP service and HTTPS.

## Data and migrations

`db/migrations/0001_extensions.sql` enables pgvector and `0002_auth.sql` creates `users`, `auth_tokens`, and `sessions`. The `migrate` Compose service records applied files in `schema_migrations` under a PostgreSQL advisory lock and completes before the API starts. Existing PostgreSQL volume data persists across `docker compose down`. The API repository uses parameterized SQL and transactions to consume tokens atomically.

## Code layout and decisions

- `apps/web`: Next.js App Router UI and same-origin API proxy.
- `apps/api`: Express routes, service, repository, mailer, configuration, and migration runner.
- `apps/worker`: separate Redis-connected process reserved for future jobs.
- `services/ml`: FastAPI readiness endpoint; no model logic yet.
- `packages/contracts`: shared TypeScript response contracts.
- `db/migrations`: ordered SQL migrations.

Health routes are `/health/live` and `/health/ready` on API and ML, plus `/api/health` on web. Liveness reports process status. Readiness reports dependency availability and returns a safe 503 body on failure.

Local Compose exposes ports for development only. Production requires TLS, restricted internal networking, managed secrets, a real mail provider, and independent service credentials. Do not expose PostgreSQL, Redis, or ML directly in production.

## Decisions

- npm workspaces keep TypeScript packages simple without introducing an additional build orchestrator.
- API dependency checks use bounded timeouts; readiness failures never expose connection details to clients.
- Worker and API are separate processes so later jobs cannot block HTTP requests.
- The landing page explicitly marks fictional examples and does not claim live listings.
- CI runs TypeScript and Python checks plus PostgreSQL auth integration tests. Compose remains a local end-to-end gate.
