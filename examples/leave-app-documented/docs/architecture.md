---
owner: Dev One
status: active
last_reviewed: 2026-12-08
---

# Architecture

leave-app is a single Express API backed by PostgreSQL. It holds the leave rules and balances, and emails approvers and employees when a request is submitted or decided.

```mermaid
flowchart LR
  client(["API client<br/>(frontend not in this repo)"])
  subgraph app [leave-app]
    api["HTTP API<br/>Express"]
    svc["LeaveService<br/>rules and balances"]
  end
  db[("PostgreSQL<br/>via Prisma")]
  mail["SMTP server"]

  client -->|"bearer JWT"| api --> svc
  svc --> db
  svc -->|"SMTP, after commit"| mail
```
*Container view. Emails are sent after the database transaction, inside the request, so a slow SMTP server slows every submit and decision.*

## Parts

| Part | Tech | Owns | Code |
|---|---|---|---|
| HTTP API | Express 4 | Routing, auth, role checks | `src/app.js`, `src/routes/`, `src/middleware/auth.js` |
| LeaveService | Node | All business rules (BR-LV-…), balance changes | `src/services/leaveService.js` |
| Working-day counter | Node | Which days count as leave | `src/lib/workingDays.js` |
| Notifier | Nodemailer | Emails; logs instead when `SMTP_HOST` is unset | `src/services/notify.js` |
| Database | PostgreSQL, Prisma 5 | Employees, leave types, balances, requests | `prisma/schema.prisma` |

## Data

See [data.md](data.md) for the ERD and the meanings the schema can't express.

## Decisions

- [ADR-0001](adr/0001-reserve-days-on-submit.md): reserve days when a request is submitted
- [ADR-0002](adr/0002-status-guarded-decisions.md): decisions only apply to pending requests, checked inside the update
