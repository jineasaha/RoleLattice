# RoleLattice

RoleLattice is being built incrementally as a candidate-focused job discovery platform. The current phase provides a landing page and working email/password accounts. The job catalog, profile onboarding, recommendations, and agents are future phases. Examples on the landing page are explicitly fictional.

## What to install

- Docker Desktop with Docker Compose, started and showing **Engine running**.
- Node.js 22 and npm 10 or newer for local checks.

PostgreSQL, Redis, the mail inbox, API, ML service, worker, and web app run inside Docker. You do not need to install them separately for the Compose workflow.

## First startup

If `.env` does not exist, run `Copy-Item .env.example .env`, then edit `.env` and set `POSTGRES_PASSWORD` to a local password. Keep `.env` private; it is ignored by Git. If it already exists, keep it and do not overwrite it.

```powershell
docker compose up --build -d
docker compose ps
```

The first command downloads images, builds the services, applies database migrations, and starts the stack. The migration container should exit successfully; `web`, `api`, `ml`, `postgres`, and `redis` should become healthy. The worker should be running. On a machine with an existing PostgreSQL volume, changing `POSTGRES_PASSWORD` in `.env` does not change the database user's stored password.

| Address                              | What it shows                                        |
| ------------------------------------ | ---------------------------------------------------- |
| <http://localhost:3000>              | Landing page                                         |
| <http://localhost:3000/sign-up>      | Create an account                                    |
| <http://localhost:8025>              | Local Mailpit inbox for verification and reset links |
| <http://localhost:3000/api/health>   | Web to API health                                    |
| <http://localhost:4000/health/ready> | API, database, Redis, and ML readiness               |
| <http://localhost:8000/health/ready> | ML readiness                                         |

To try authentication, sign up with an email address, open its message in Mailpit, follow the verification link, and sign in. Mailpit catches local messages; it does not send them to the real internet. The post-sign-in `/onboarding` page is a protected placeholder because profile setup belongs to the next phase.

## Every time you work on the project

1. Start Docker Desktop and wait for its engine to run.
2. Open this project in VS Code and run `docker compose up -d` in the project terminal.
3. Check `docker compose ps`, then open <http://localhost:3000>.

When finished, run `docker compose down`. This stops containers and keeps the PostgreSQL data volume. **Do not add `-v` unless you intentionally want to delete the local database.** To see logs, run `docker compose logs -f api web` (press Ctrl+C to stop watching).

## Checks and database inspection

Run `npm install`, then `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`, `npm run build`, and `npm run smoke`. `npm run test:integration` needs a disposable PostgreSQL database named in `TEST_DATABASE_URL`; it creates auth tables and removes only its own test user. Do not point it at a production database. CI creates this database automatically. For Python, create a virtual environment under `services/ml`, install `requirements.txt`, then run `python -m pytest` and `ruff check .` from `services/ml`.

API and database checks from PowerShell:

```powershell
Invoke-RestMethod http://localhost:4000/health/live
Invoke-RestMethod http://localhost:4000/health/ready
Invoke-RestMethod http://localhost:3000/api/health
docker compose exec postgres psql -U rolelattice -d rolelattice -c '\dt'
```

The last command lists tables; `users`, `auth_tokens`, `sessions`, and `schema_migrations` should appear after migration.

For pgAdmin, register a separate server named **RoleLattice Docker** with host `127.0.0.1`, port `5433`, maintenance database `rolelattice`, username `rolelattice`, and the `POSTGRES_PASSWORD` value from `.env`. The port differs from PostgreSQL's internal container port (`5432`) so it does not conflict with a PostgreSQL installation on Windows.

See [architecture](docs/ARCHITECTURE.md) for auth routes and [progress](docs/PROGRESS.md) for verification status. The product specification is `RoleLattice_Product_and_Engineering_Blueprint.docx`.
