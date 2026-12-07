---
owner: Dev One
status: active
last_reviewed: 2026-12-08
---

# ADR-0001: Reserve days when a request is submitted

Status: Accepted (recorded retroactively on 2026-12-08)
Date: 2026-09-21 · Deciders: Dev One (author of commit 17348ab; other deciders to confirm)

## Context

Several pending requests from one employee could each pass the balance check on their own and together exceed the balance once approved.

## Options

Alternatives not recorded. The commit that introduced the behaviour (17348ab, "reserve days on submit") gives the choice but not what else was considered.

## Decision

Submitting a request reserves its working days in `LeaveBalance.reservedDays`. The available balance subtracts reserved days, so later requests see the reduced balance immediately.

## Consequences

- Approving moves days from reserved to used; rejecting and cancelling release them. Every path out of `PENDING` must adjust `reservedDays` (BR-LV-04).
- The balance an employee sees is always net of pending requests.
- Reserved days for a request that is never decided stay reserved indefinitely; there is no expiry job.
