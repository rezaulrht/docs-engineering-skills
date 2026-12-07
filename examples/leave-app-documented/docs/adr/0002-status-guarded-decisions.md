---
owner: Dev Two
status: active
last_reviewed: 2026-12-08
---

# ADR-0002: Decisions apply only to pending requests, checked inside the update

Status: Accepted (recorded retroactively on 2026-12-08)
Date: 2026-11-30 · Deciders: Dev Two (author of commit be0fb5e; other deciders to confirm)

## Context

Commit be0fb5e is titled "fix double approve". Approving the same request twice in quick succession could change the balance twice. (Root cause as recorded in the code comment; the original bug report is to confirm.)

## Options

Alternatives not recorded.

## Decision

`decide()` and `cancel()` change the status with `updateMany({ where: { id, status: 'PENDING' } })` inside a transaction and adjust the balance only if exactly one row changed. A second, concurrent call finds no pending row and gets `409 NOT_PENDING`.

## Consequences

- A request leaves `PENDING` once, so the balance changes once (BR-LV-06).
- Clients must treat `409 NOT_PENDING` as "already decided", not as a failure to retry.
- The approver's email is sent after the transaction commits; a failed email doesn't undo the decision.
