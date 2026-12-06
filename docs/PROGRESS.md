# Progress

## Phase 0 — Project Setup and Architecture

Initialized Git and scaffolded npm workspaces, Next.js web, Express API, FastAPI ML, Node worker, shared contracts, Docker Compose, PostgreSQL with pgvector, Redis, environment examples, health checks, structured API errors, tests, CI checks, and architecture docs. The preview page is explicitly labelled as a setup preview.

Verification on 2026-12-05: TypeScript typecheck, ESLint, Prettier check, Node build, 12 Vitest tests, 2 Pytest tests, Ruff, and dependency audit passed with zero reported vulnerabilities. The user subsequently started the Phase 0 Compose stack with healthy web, API, ML, PostgreSQL, and Redis containers.

## Phase 1 — Landing and authentication

Added the responsive landing page, sign-up/sign-in, email verification, password recovery, and a protected onboarding placeholder. The API now has validated auth routes, rate limiting, email delivery, database-backed sessions, and idempotent SQL migrations. Mailpit provides a local inbox. Added unit, UI interaction, and PostgreSQL integration tests plus a CI database service.

Verification on 2026-12-06: 27 unit/UI tests, 3 PostgreSQL integration tests, TypeScript typecheck, ESLint, Prettier, and the production Node/Next build passed. Docker Compose rebuilt successfully after its data disk was moved to D:. PostgreSQL migrations applied, all long-running services became healthy, and the smoke test passed. A real registration message reached Mailpit; its verification link, sign-in session, current-user endpoint, and sign-out worked through the web proxy. The disposable test account was removed. The landing, sign-up, and sign-in pages were visually reviewed at desktop width. The browser tool did not expose a mobile viewport control, so mobile layout has not received a manual screenshot review.

Authentication is intended for local development and later production hardening. Configure HTTPS and a real SMTP provider before public deployment. Profile onboarding, live job discovery/ingestion, recommendations, and agents remain future phases.

The local PostgreSQL host port was changed from 5432 to 5433 after confirming a Windows PostgreSQL 18 server also listens on 5432. Container-to-container connections remain on port 5432; the named data volume is preserved.

### Landing and authentication visual refinement — 2026-12-06

Refined the Phase 1 landing and shared authentication pages with an editorial hierarchy, restrained glass surfaces, layered blue backgrounds, improved form controls, and responsive navigation. Times New Roman is now the sitewide font. The fictional discovery preview and future-feature disclosures remain explicit. Authentication behavior and API contracts were not changed. Added a landing-page UI test covering account navigation and demo disclosures.

Verification: web production build, workspace TypeScript checks, 28 unit/UI tests, targeted web ESLint, and Prettier checks passed. Repository-wide ESLint still reports 143 errors in bundled `.agents/skills` scripts unrelated to this UI change. Manual browser review could not be completed: the in-app browser timed out on localhost and Chrome computer access was denied; Docker Desktop's engine was also unavailable. A responsive visual review remains required before considering this refinement fully reviewed.
