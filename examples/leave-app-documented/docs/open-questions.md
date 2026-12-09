---
owner: Dev One
status: active
last_reviewed: 2026-12-08
---

# Open questions

| # | Question | Where it matters | Asked | Status |
|---|---|---|---|---|
| 1 | What is the source, and who approved, each of BR-LV-01…11? | docs/rules/leave.md | 2026-12-08 | to confirm |
| 2 | Should declared holidays be excluded from leave days? `countWorkingDays()` supports them, but `submit()` never passes any, so only Fridays are excluded. | BR-LV-07, docs/glossary.md | 2026-12-08 | to confirm (possible bug) |
| 3 | Who issues the JWTs this API accepts (SSO, another service)? | README, docs/architecture.md | 2026-12-08 | to confirm |
| 4 | `prisma/migrations/` isn't committed. How is the production schema created today? | docs/deployment.md, docs/data.md | 2026-12-08 | to confirm |
| 5 | Where does the app run, who deploys it, and where do production secrets live? | docs/deployment.md | 2026-12-08 | to confirm |
| 6 | Why were reserve-on-submit and status-guarded updates chosen, and what else was considered? | ADR-0001, ADR-0002 | 2026-12-08 | to confirm |
| 7 | Should a request that spans New Year be split between two years' balances? Today it counts against the start year. | docs/data.md | 2026-12-08 | to confirm |
| 8 | There's no lockfile, so installs aren't reproducible and `npm ci` fails. Commit `package-lock.json`? | README.md, docs/deployment.md | 2026-12-09 | to confirm |
