---
owner: Dev One
status: draft
last_reviewed: 2026-12-08
---

# Glossary

Meanings are inferred from the code and still need confirming by whoever owns the HR policy.

| Term | Meaning in this project | In code |
|---|---|---|
| Working day | Any day except Friday (declared holidays are supported but not yet passed in; see open questions) | `countWorkingDays()` |
| Leave type | A category with its own yearly quota: Annual, Sick, Casual in the seed data | `LeaveType` |
| Quota | Days of a leave type an employee gets per year | `yearlyQuota` |
| Carry-forward | Unused days brought from last year; at most 5 count | `carriedDays`, `MAX_CARRY_FORWARD` |
| Reserved days | Days held by pending requests | `reservedDays` |
| Used days | Days of approved requests, plus HR adjustments | `usedDays` |
| Available balance | Quota + carry-forward − used − reserved | `available` |
| Approver | The first active manager above the employee, fixed at submission | `approverId` |
| Decide | Approve or reject a pending request | `decide()` |
| HR admin | Role that can decide any request and adjust balances | `HR_ADMIN` |
