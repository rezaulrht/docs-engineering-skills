---
owner: to confirm
status: draft
last_reviewed: 2026-12-08
---

# Deploying leave-app

Draft. The repository has no deploy configuration, so where it runs and who deploys it are still to confirm. The steps below come from `package.json` and the Prisma setup.

## Before you start

- Node.js 20 or later, and network access to the production PostgreSQL database.
- Environment variables: every one in [.env.example](../.env.example). Real values live in: to confirm.
- Migrations: `prisma/migrations/` must exist and be committed. It doesn't yet (see [open questions](open-questions.md)), so `migrate deploy` has nothing to apply.

## Steps

1. Back up the database.
   ```bash
   pg_dump -Fc -d "$DATABASE_URL" -f leave-$(date +%F).dump
   ```
   Check: the file exists and isn't empty.
2. Apply migrations before starting the new code.
   ```bash
   npx prisma migrate deploy
   ```
   Check: "All migrations have been successfully applied."
3. Install and start.
   ```bash
   npm install --omit=dev      # npm ci once a lockfile is committed (open question 8)
   npx prisma generate
   npm start
   ```
4. Verify.
   ```bash
   curl -fsS https://<host>/health
   ```
   Check: `{"ok":true}`. This doesn't test the database; also submit a request as a test user.

## Database changes

Use Expand → Migrate → Contract: add columns in one release, switch the code in the next, drop old columns only once rollback is no longer needed.

## Rollback

- When: to confirm.
- Who decides: to confirm.
- Code: redeploy the previous commit.
- Data: requests created since the deploy stay; restore the dump from step 1 only if a migration damaged data.
