---
owner: Dev One
status: active
last_reviewed: 2026-12-08
---

# leave-app

An HTTP API for leave requests: employees request leave, their reporting manager approves or rejects it, and balances update automatically.

## Run locally

You need Node.js 20 or later and a PostgreSQL database.

```bash
cp .env.example .env        # then set DATABASE_URL and JWT_SECRET
npm install                 # no lockfile yet, so npm ci won't work (open question 8)
npx prisma migrate dev      # creates the tables
npm run db:seed             # demo leave types and three demo users
npm run dev
```

Check it's running: `curl http://localhost:3000/health` returns `{"ok":true}`.

Every `/api/v1` route needs a bearer token signed with `JWT_SECRET`, with the employee's id in `sub` and their role in `role`. This app doesn't issue tokens (see [open questions](docs/open-questions.md)).

## Test

```bash
npm test
```

## Where things are

- [docs/architecture.md](docs/architecture.md): one-page overview
- [docs/glossary.md](docs/glossary.md): business terms and their names in code
- [docs/rules/leave.md](docs/rules/leave.md): business rules (BR-LV-…)
- [docs/data.md](docs/data.md): ERD and what the schema can't say
- [docs/adr/](docs/adr/): why things are the way they are
- [openapi.yaml](openapi.yaml): API contract
- [docs/deployment.md](docs/deployment.md): deploying (draft)

## Owner

Dev One (dev1@example.test)
