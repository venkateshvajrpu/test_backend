# Local Vendor Food Platform - Backend

NestJS API for a multi-tenant local vendor food platform (Phase 1: admin auth + dashboard shell).

## Stack
- NestJS
- TypeORM + MariaDB
- Session/cookie auth (Passport local)
- Pod-based architecture (`src/pods/*`)

## Phase 1 Endpoints
- `GET /health`
- `POST /admin/auth/login`
- `POST /admin/auth/logout`
- `GET /admin/auth/me`
- `GET /admin/dashboard/summary`

## Tenant Resolution
- Primary: subdomain (`demo-a.localhost`)
- Fallback: `x-tenant-id` header (for inter-service APIs)
- Reject when both are missing or conflict

## Local Setup

1. Copy env file:
```bash
cp .env.example .env
```

2. Start MariaDB:
```bash
docker compose up -d
```

3. Install and seed:
```bash
npm install
npm run seed
```

4. Start API:
```bash
npm run start:dev
```

API runs at `http://localhost:3000`.

## Seeded Admin Accounts
- Tenant `demo-a`: `admin@demo-a.local` / `Admin@12345`
- Tenant `demo-b`: `admin@demo-b.local` / `Admin@12345`

Use header for local dev:
```bash
curl -i -H "x-tenant-id: demo-a" http://localhost:3000/health
```

## Secrets Policy
- Keep all private keys/secrets only in `.env` or deployment secret manager.
- Commit only `.env.example` placeholders.

## Architecture Guardrails
See project root rule files:
- `backend-architecture.rule.md`
- `multitenancy.rule.md`
- `security-secrets.rule.md`
- `phase1-admin-scope.rule.md`

## Backend Pod Structure
```text
src/pods/
  identity/   # admin auth
  admin/      # dashboard summary
  tenancy/    # tenant resolution + tenant DB routing
  billing/    # reserved scaffold
```
