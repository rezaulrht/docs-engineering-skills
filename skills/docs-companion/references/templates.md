# Templates

Short on purpose. Delete sections you don't need. Every command shown is an example for a Node.js + Prisma project: replace it with the real command from the repository you are documenting, and never leave an example command in a finished doc unless the repo actually uses it.

Contents: [README](#readme) · [BRD](#brd) · [Scope and decision log](#scope-and-decision-log) · [Glossary](#glossary) · [Business rules](#business-rules) · [User story](#user-story) · [Architecture overview](#architecture-overview) · [ADR](#adr) · [Feature doc](#feature-doc) · [Pull request](#pull-request) · [Deployment guide](#deployment-guide) · [.env.example](#envexample) · [Runbook](#runbook) · [Postmortem](#postmortem) · [Release notes](#release-notes) · [CHANGELOG](#changelog) · [Tech debt register](#tech-debt-register) · [Onboarding order](#onboarding-order) · [Time capsule](#time-capsule)

---

## README

```markdown
# <Project name>

<One sentence: what it does and for whom.>

## Run locally

<!-- e.g. Node + Prisma; use the repo's real commands -->
cp .env.example .env
npm ci
npx prisma migrate dev
npm run dev

Open http://localhost:3000. You should see <what success looks like>.

## Test

npm test

## Where things are

- docs/architecture.md: one-page overview
- docs/glossary.md: business terms
- docs/rules/: business rules (BR-…)
- docs/adr/: why things are the way they are
- openapi.yaml: API contract

## Owner

<Team or person, and how to reach them>
```

The first two lines must say what the project is and how to run it.

---

## BRD

```markdown
---
owner: <BA or PM>
status: draft
last_reviewed: YYYY-MM-DD
---

# BRD-001: <Business problem in a few words>

## Problem
<What happens today, in numbers. "About 300 paper requests a month; approval takes 4 days on average.">

## Goals
- <Measurable goal: "Cut average approval time from 4 days to 1.">
- <…>

## Stakeholders
<Who is affected or decides.>

## How success is measured
<Which numbers, measured when. "Average approval time, three months after launch.">
```

Business language only. No technology.

---

## Scope and decision log

```markdown
---
owner: <BA or PM>
status: active
last_reviewed: YYYY-MM-DD
---

# Scope: <release name>

## In this release
- <Feature>

## Not in this release
- <Thing someone will ask for> (planned for <version or "not planned">)

## Decision log

| Date | Decision | Who |
|---|---|---|
| YYYY-MM-DD | <One line> | <Name, role> |
```

The "not in this release" list is the most useful part. Write at least three items.

---

## Glossary

```markdown
---
owner: <BA>
status: active
last_reviewed: YYYY-MM-DD
---

# Glossary

| Term | Meaning in this project | In code |
|---|---|---|
| Working day | Any day except Fridays and the client's declared holidays | `workingDay` |
```

One meaning per term. Use the "In code" name in variables, tables and API fields.

---

## Business rules

One file per business area, for example `docs/rules/leave.md`. This is the only place rules are written out; everything else cites the ID.

```markdown
---
owner: <BA>
status: active
last_reviewed: YYYY-MM-DD
---

# Business rules: <area>

| ID | Rule | Source | Approved by | Enforced in |
|---|---|---|---|---|
| BR-XX-01 | <One testable sentence> | <Policy §, meeting date, ADR> | <Name, role> | `src/…` |
| BR-XX-02 | <Rule inferred from code> | inferred — confirm with owner | to confirm | `src/…` |
```

IDs are permanent. A retired rule keeps its row with "Retired YYYY-MM-DD, replaced by BR-XX-07". Never reuse an ID.

---

## User story

```markdown
## <PROJ-123>: <short title>

As a <role>, I want <capability>, so that <benefit>.

AC-1 · <name>: Given <state>, when <action>, then <observable result>. (BR-XX-01)
AC-2 · <name>: Given …, when …, then …. (BR-XX-02)

NFR: <a number, e.g. "95% of requests respond within 500 ms with 200 concurrent users">
```

---

## Architecture overview

````markdown
---
owner: <Tech lead>
status: active
last_reviewed: YYYY-MM-DD
---

# Architecture

<Two sentences: what the system does and its main parts.>

```mermaid
flowchart LR
  user([Staff and HR<br/>browser]) --> web[Frontend<br/>Next.js]
  web --> api[Backend API<br/>Express]
  api --> db[(PostgreSQL)]
  api --> redis[(Redis<br/>cache and queue)]
```
*Container view. Note that cache and queue share one Redis instance.*

## Parts

| Part | Tech | Owns | Code |
|---|---|---|---|
| Backend API | Express | Business rules, auth | `src/` |

## Data
Link to the ERD and to what the schema can't express (units, allowed transitions).

## Decisions
Links to the ADRs that shaped this.
````

---

## ADR

```markdown
---
owner: <Name>
status: active
last_reviewed: YYYY-MM-DD
---

# ADR-000X: <Short decision title>

Status: Proposed | Accepted | Superseded by ADR-00Y
Date: YYYY-MM-DD · Deciders: <names>

## Context
What problem forces a decision now?

## Options
A. <…> (pros / cons)
B. <…> (pros / cons)
C. <…> (pros / cons)

## Decision
We choose <option> because <reason>.

## Consequences
What becomes easier, what becomes harder, what we must now do (migrations, new rules, follow-up ADRs).
```

File name: `docs/adr/000X-<slug>.md`. Never delete an ADR. When a decision changes, write a new one and set the old one's status to "Superseded by ADR-00Y".

---

## Feature doc

```markdown
---
owner: <Developer>
status: active
last_reviewed: YYYY-MM-DD
---

# <Feature name>

## What it does
<Two or three sentences in business language.>

## Where things are
Rules: BR-… · Decisions: ADR-… · API: openapi.yaml#/… · Stories: …

## Workflow
<Mermaid state or flow diagram if the feature has states.>

## Code map
- `src/…`: <what lives here>

## Careful
<The one or two things that will bite a newcomer.>
```

---

## Pull request

Save as `.github/pull_request_template.md`.

```markdown
## What and why
<Link the story or bug. One paragraph.>

## Changes
-

## How it was verified
- Unit:
- Integration:
- Manual:

## Docs
- [ ] openapi.yaml
- [ ] feature doc
- [ ] rules file
- [ ] ADR
- [ ] .env.example / deployment guide
- [ ] CHANGELOG
- [ ] N/A (say why)

## Deploy notes
<Migrations, env vars, order of steps, rollback path.>

## Definition of Done
- [ ] Acceptance criteria met
- [ ] Tests pass
- [ ] Rule IDs cited in code and tests
- [ ] Migration and rollback path described above
```

---

## Deployment guide

```markdown
---
owner: <DevOps or tech lead>
status: active
last_reviewed: YYYY-MM-DD
---

# Deploying <project>

Test of this guide: someone who has never deployed it can follow it alone.

## Before you start
- Access needed: <which accounts, where they are managed>
- Environment variables: see `.env.example`; values live in <secret manager name>

## Steps
<!-- e.g. Node + Prisma; use the repo's real commands -->
1. Take a backup.
   <command>
   Check: <what you should see>
2. Run migrations (before deploying the code).
   npx prisma migrate deploy
   Check: "All migrations have been successfully applied."
3. Build and start.
   npm ci && npm run build && npm run start
4. Verify.
   curl -fsS https://<host>/health
   Check: HTTP 200.

## Database changes: Expand → Migrate → Contract
1. Expand: add the new column or table. Old code still works.
2. Migrate: deploy new code, copy old data across.
3. Contract: in a later release, once rollback is no longer needed, drop the old column.

## Rollback
- When: <conditions, e.g. error rate above X for Y minutes>
- Who decides: <name or role>
- Commands: <exact commands>
- Data: <what happens to data written since the deploy>
```

---

## .env.example

```bash
# Every variable the app reads. Example values only; real secrets live in <secret manager>.
DATABASE_URL=postgresql://user:pass@localhost:5432/app   # required
REDIS_URL=redis://localhost:6379                         # required: cache and queue
JWT_SECRET=change-me                                     # required, 32+ characters
SMTP_HOST=                                               # optional: blank = log emails instead
```

---

## Runbook

```markdown
---
owner: <On-call owner>
status: active
last_reviewed: YYYY-MM-DD
---

# RUNBOOK-00X: <Symptom as the user would describe it>

## Symptoms
<What people see. What the dashboards show.>

## Check
1. <Command> — fine if <expected output>.
2. <Log to search, and for what>.
3. <Thing to rule out>.

## Fix
<Exact steps. Say what never to do, e.g. "never delete queue keys".>

## Confirm
<How to prove it's fixed: a test action and what should happen.>

## Escalate
Not fixed in <N> minutes: call <name/role, how>. Tell <stakeholder> <what to say>.
```

Written for someone woken at 3 a.m. who may not know the system.

---

## Postmortem

```markdown
---
owner: <Incident lead>
status: active
last_reviewed: YYYY-MM-DD
---

# Postmortem: <title> (YYYY-MM-DD)

Severity: <1–4> · Author: <name>

## Impact
Who was affected, for how long, any data loss.

## Timeline
HH:MM detected · HH:MM cause found · HH:MM mitigated · HH:MM resolved

## Root cause
The weakness in the system, not the person.

## Went well
## Went badly

## Actions
| Action | Owner | Due |
|---|---|---|
| <Change> | <Name> | YYYY-MM-DD |
```

Blameless: if people get blamed, the next mistake gets hidden.

---

## Release notes

For users and the client. Plain language, no ticket IDs.

```markdown
# <Month> update

- You can now <new thing>.
- <Visible improvement>.
- Fixed: <problem as the user experienced it>.
```

---

## CHANGELOG

For developers. Keep a Changelog headings.

```markdown
# Changelog

## [Unreleased]

## [1.4.0] - YYYY-MM-DD
### Added
- POST /api/v1/leaves (HRMS-124)
### Changed
### Fixed
- Double deduction on repeated approve (BUG-042, ADR-004)
### Removed
### Security
- Bump jsonwebtoken to 9.0.2
```

---

## Tech debt register

```markdown
---
owner: <Tech lead>
status: active
last_reviewed: YYYY-MM-DD
---

# Technical debt

| ID | Debt | Risk | Priority | Added |
|---|---|---|---|---|
| TD-001 | <Shortcut taken> | <What can go wrong> | High / Medium / Low | YYYY-MM-DD |
```

---

## Onboarding order

```markdown
# Your first day

1. README: get it running locally within an hour.
2. docs/architecture.md: where each part lives.
3. docs/glossary.md: the business terms.
4. docs/features/<your module>.md: with links to its rules, ADRs and API.
5. docs/adr/: read the titles; they explain most of why things are the way they are.
6. Your first PR: fix something wrong or unclear in the docs.
```

---

## Time capsule

Save as `docs/TIME-CAPSULE.md`. Names and locations only; never secret values.

```markdown
---
owner: <Name>
status: active
last_reviewed: YYYY-MM-DD
frozen_on: YYYY-MM-DD
---

# Time capsule: <project>

<Two sentences: what this app did, for whom, and why it was frozen.>

## Read this first
1. This file.
2. README.md
3. docs/architecture.md
4. docs/adr/ (titles)

## How to run it today
| Thing | Version | Notes |
|---|---|---|
| Runtime | Node 24.11.1 (from .nvmrc) | or: "not pinned; engines >=20; verified on Node 24.11.1" |
| Database | PostgreSQL 16.4 | from `SELECT version();` on the live server |
| Key packages | express 4.22.3, prisma 5.22.0 | from the lockfile; say "resolved at the freeze" if the lockfile was created at the freeze |
| Lockfile | package-lock.json, last changed YYYY-MM-DD | |

| Step | Command | Verified |
|---|---|---|
| Install | npm ci | YYYY-MM-DD, worked |
| Migrate | npx prisma migrate deploy | not verified: no database available |
| Test | npm test | YYYY-MM-DD, 41 passed |
| Run | npm start | YYYY-MM-DD, health check 200 |

Database dump and restore:
<dump command>
<restore command into a new scratch database, never the live one>
To restore production itself, follow docs/deployment.md#rollback with the owner's approval.
Latest dump: <where it is stored, date>

## Last known good deploy
Commit <sha> · YYYY-MM-DD · <where: host, region, service name>

## Where things live (names and locations only)
| What | Where | Account owner |
|---|---|---|
| Source code | <repo URL> | <name> |
| Hosting | <provider, project name> | <name> |
| Domain and DNS | <registrar, DNS provider> | <name> |
| Secrets | <secret manager, vault path> | <name> |
| Email / SMS / payments | <provider> | <name> |

## Known limitations
- <…>

## Open technical debt
See docs/tech-debt.md, or list the top items here.

## Risks with dates
| Risk | Date | What happens | What to do |
|---|---|---|---|
| Node 20 end of life | 2026-04-30 | No security patches | Upgrade before reviving |
| Open security advisories (npm audit) | Already open at the freeze | <package, severity, what an attacker can do> | Upgrade to <first fixed version> before going live |
| Backups after the database is deleted | <retention, e.g. 7 days> | All data gone | Store a dump outside the hosting account |
| TLS certificate for <domain> | YYYY-MM-DD | Site shows a warning | Renew at <provider> |
| Domain <name> renewal | YYYY-MM-DD | Domain lost | Renew at <registrar> |

## Revival log
| Date | Who | What broke | What was done |
|---|---|---|---|
| YYYY-MM-DD | <name> | <summary> | [Revival report](revivals/YYYY-MM-DD.md) |
```
