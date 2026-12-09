---
owner: rezaulrht
status: active
last_reviewed: 2026-12-09
---

# Test run: docs-companion and docs-time-capsule, 2026-12-09

The two lifecycle skills that the [first test run](2026-12-08-leave-app.md) didn't cover, each run end to end by an agent following the skill as written. The owner's answers were simulated: the recommended answer was taken, except where a run needed a fact only a person has (goals, account holders), which were invented for the test and marked as such in the scenario below.

## docs-companion: a new app, from kickoff to its first incident

Scenario: `tiffin-orders`, an office lunch-ordering service with no code. 120 staff order on paper; the caterer gets the list by phone. Five stages, one commit each, dated October–November 2026.

| Stage | What the skill produced | Result |
|---|---|---|
| Kickoff | BRD with three measurable goals, `docs/scope.md` with four "not in this release" items and the decision log, glossary, rules file (BR-OR-01, BR-OR-02), `AGENTS.md` with the companion line, one-sentence README | Pass, after fix 1 |
| Design | ADR-0001 (stack, three options), architecture with container diagram, ERD, permission matrix for four roles, NFRs with numbers, `openapi.yaml` before any code | Pass |
| First feature | Code and tests (3 pass); story in the PR description; feature doc with state diagram; rules file "Enforced in" filled; `.env.example`; README and `AGENTS.md` commands; CHANGELOG `[Unreleased]`; ADR-0002 (auth via proxy header, `Proposed`) caught as a big decision | Pass, after fixes 2–4 |
| Release 0.1.0 | ADR-0002 accepted before release; deployment guide with checks after each step, including a check that the API port is closed; rollback plan; release notes separate from the CHANGELOG; tag | Pass, after fix 5 |
| Incident | Blameless postmortem with owned, dated actions; RUNBOOK-001 for the symptom; tech debt register; architecture caption updated with the risk | Pass |

Not exercised: handover and the growth signals.

## docs-time-capsule: freeze and revive

Scenario: `examples/leave-app-documented` with its history moved back so the last commit is 2025-11-20 (dormant for over a year). Freeze-checkpoint answers simulated: DigitalOcean droplet and managed PostgreSQL 15, Mailgun, the client's Keycloak. Real checks: `npm ls`, `npm test`, `npm outdated`, `npm audit`, and endoflife.date for Node.js, Express, Prisma and PostgreSQL.

| Step | Result |
|---|---|
| Freeze: versions | Found no lockfile. `npm ci` failed; versions from `npm ls` were today's resolution, not production's. Lockfile generated and committed at the freeze, labelled "resolved at the freeze" |
| Freeze: dated risks | Node 20 past end of life (2026-04-30) though `engines` allows it; PostgreSQL 15 ends 2027-11-11; endoflife.date has no Prisma page (marked `to confirm`); 7-day backup retention after deletion |
| Freeze: advisories | `npm audit`: one high-severity nodemailer entry (≤ 10.1.3, 22 advisories), fixed in 10.6.5 |
| Freeze: capsule | `docs/TIME-CAPSULE.md` with read-this-first order, versions, commands with "verified" column, last known good deploy, where things live (no secret values), limitations, risks with dates; `AGENTS.md` marked frozen; tag `frozen-2026-12-09` |
| Revive | Install check showed the leftover `node_modules` held 100+ packages the lockfile doesn't list: tests passed on leftovers. Revival report written with the closed Mailgun account (simulated), advisories and EOL runtime, ordered by what to fix first |

## Problems found in the skills, and the fixes

| # | Problem | Skill | Fix |
|---|---|---|---|
| 1 | Kickoff listed the questions after the documents, but the BRD needs the user's goal numbers first | docs-companion | Ask first, then write |
| 2 | No home for the scope doc, decision log, data page, permission matrix, release notes, open questions, capsule or revival reports | method (all) | Standard layout now lists every one |
| 3 | No update-matrix row for a new command or setup step, so the first `npm test` didn't reach the README or `AGENTS.md` | method, docs-companion | New row; `AGENTS.md` says "Commands: none yet" until then |
| 4 | The matrix sent a new env var to a deployment guide and a feature to a user guide that don't exist before the first release | method, docs-companion | Don't create a document for one change; keep the fact where it will be written from, and say so in the PR |
| 5 | Stories had nowhere to live without a tracker | method, docs-companion | PR description, with criteria worth keeping copied into the feature doc |
| 6 | Nothing stopped a release built on a `Proposed` ADR (auth) or unconfirmed rules | docs-companion | Release gate: no Proposed ADR it depends on, rules confirmed or accepted, no High audit findings |
| 7 | The deployment guide's verify step had no health endpoint to call | docs-companion | Use a real read-only request and log the missing endpoint as tech debt |
| 8 | A runbook was required for every incident, even when the only fix is code | docs-companion | Runbook when on-call can act; otherwise regression test and ADR |
| 9 | No lockfile check: versions from `npm ls` looked exact but weren't production's, and `npm ci` failed | docs-time-capsule, docs-catchup | Check for a lockfile; at freeze, commit one and label the versions; in catch-up, write `npm install` and raise it as an open question |
| 10 | Security advisories were only checked at revival | docs-time-capsule | `npm audit` (or equivalent) at freeze, into the risks table |
| 11 | No fallback when endoflife.date has no page | docs-time-capsule | Check the project's own support policy, otherwise `to confirm` |
| 12 | Revive said "rebuild with the recorded versions" without saying where; an old folder passed on leftovers, and `npm ci` would delete it | docs-time-capsule | Rebuild in a fresh clone or worktree; use the oldest supported version when only a range is recorded |
| 13 | No location for the revival report; capsule template had no way to record which commands were verified | docs-time-capsule, templates | `docs/revivals/YYYY-MM-DD.md`; template has Verified, lockfile, advisory and backup-retention rows |
| 14 | A configurable business rule (cutoff time in an env var) had no guidance | docs-companion | Change playbook: the rules file names the setting; changing it needs the rule's owner |

The documented example had bug 9 in it: its README and deployment guide said `npm ci` with no lockfile. Both now say `npm install`, and open question 8 asks for a lockfile.

## Not tested

- docs-companion's handover mode and growth suggestions.
- A clean `npm ci`, `prisma generate` and migrations against a real database in the revive run (they need downloads and a database).
- A revival long after the freeze: here the revive ran on the freeze date, so no risk passed between the two.
