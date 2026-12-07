---
owner: Dev One
status: draft
last_reviewed: 2026-12-08
---

# Business rules: leave

The only place these rules are written out. Code, tests and other docs cite the ID. All rules were inferred from the code on 2026-12-08; none has a confirmed source yet.

| ID | Rule | Source | Approved by | Enforced in |
|---|---|---|---|---|
| BR-LV-01 | A request can't be submitted if it needs more working days than the employee's available balance for that leave type. | inferred — confirm with owner | to confirm | `src/services/leaveService.js` `submit()` |
| BR-LV-02 | A request can't overlap any pending or approved request from the same employee. | inferred — confirm with owner | to confirm | `submit()` |
| BR-LV-03 | Nobody can approve or reject their own request, whatever their role. | inferred — confirm with owner | to confirm | `decide()` |
| BR-LV-04 | Submitting reserves the days. Approving turns reserved days into used days. Rejecting or cancelling releases them. | inferred — confirm with owner; see ADR-0001 | to confirm | `submit()`, `decide()`, `cancel()` |
| BR-LV-05 | A request goes to the employee's reporting manager. If that manager is inactive, it goes to the next active manager up the chain. With no active manager, the request can't be submitted. | inferred — confirm with owner | to confirm | `findApprover()` |
| BR-LV-06 | Only pending requests can be approved, rejected or cancelled. A decided request never changes again. | inferred — confirm with owner; see ADR-0002 | to confirm | `decide()`, `cancel()` |
| BR-LV-07 | Leave is counted in working days. Fridays don't count. | inferred — confirm with owner | to confirm | `src/lib/workingDays.js` |
| BR-LV-08 | At most 5 carried-forward days count towards the balance. | inferred — confirm with owner | to confirm | `getBalance()` |
| BR-LV-09 | Only the request's approver or an HR admin can decide it. | inferred — confirm with owner | to confirm | `decide()`, route guards |
| BR-LV-10 | Only the employee who made a request can cancel it. | inferred — confirm with owner | to confirm | `cancel()` |
| BR-LV-11 | Only an HR admin can change an employee's used or carried-forward days directly. | inferred — confirm with owner | to confirm | `src/routes/balances.js` |
