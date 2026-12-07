# AGENTS.md

## Project
HTTP API for leave requests, approvals and balances (Express + Prisma + PostgreSQL). Read docs/architecture.md and docs/glossary.md first.

## Where things are
- docs/rules/leave.md: business rules BR-LV-01…11; cite IDs in comments and tests
- docs/adr/: decisions; read the titles before changing balance or approval logic
- docs/data.md: what the schema can't say (working days, status transitions)
- openapi.yaml: API contract

## Commands
npm ci
npm run dev            # needs DATABASE_URL and JWT_SECRET, see .env.example
npm test               # must pass before any PR
npx prisma migrate dev # create a migration after a schema change

## Rules
- Change balances only through LeaveService (submit, decide, cancel); every path out of PENDING must adjust reservedDays (BR-LV-04, ADR-0001).
- Status changes must keep the `status: 'PENDING'` guard inside the update (BR-LV-06, ADR-0002).
- Every route change updates openapi.yaml in the same PR.
- Rules are written out only in docs/rules/leave.md; cite the ID elsewhere.
- No real employee names or emails in tests, seeds or fixtures; use example.test addresses.

## Docs
Update docs in the same change as the code; see the update matrix in CONTRIBUTING.md.
Use the docs-companion skill on every change.
