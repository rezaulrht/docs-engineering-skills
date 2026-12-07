---
owner: Dev One
status: active
last_reviewed: 2026-12-08
---

# Data

Column names and types live in [prisma/schema.prisma](../prisma/schema.prisma). This page covers what the schema can't say.

```mermaid
erDiagram
  EMPLOYEE ||--o{ EMPLOYEE : "manages"
  EMPLOYEE ||--o{ LEAVE_REQUEST : "submits"
  EMPLOYEE ||--o{ LEAVE_REQUEST : "approves"
  EMPLOYEE ||--o{ LEAVE_BALANCE : "has"
  LEAVE_TYPE ||--o{ LEAVE_REQUEST : "is of"
  LEAVE_TYPE ||--o{ LEAVE_BALANCE : "is of"

  EMPLOYEE {
    uuid id PK
    enum role "EMPLOYEE, MANAGER, HR_ADMIN"
    bool active
    uuid managerId FK "reporting manager"
  }
  LEAVE_TYPE {
    uuid id PK
    string name "Annual, Sick, Casual"
    int yearlyQuota
  }
  LEAVE_BALANCE {
    uuid employeeId FK
    uuid leaveTypeId FK
    int year
    int usedDays
    int reservedDays
    int carriedDays "only 5 count, BR-LV-08"
  }
  LEAVE_REQUEST {
    uuid id PK
    uuid employeeId FK
    uuid approverId FK
    date startDate
    date endDate
    int days "working days, BR-LV-07"
    enum status "PENDING, APPROVED, REJECTED, CANCELLED"
  }
```
*One balance row per employee, leave type and year. The request's approver is fixed when it is submitted.*

## What the schema doesn't say

- **`days` counts working days**, not calendar days: Fridays are excluded (BR-LV-07).
- **Available balance** = `yearlyQuota` + min(`carriedDays`, 5) − `usedDays` − `reservedDays` (BR-LV-01, BR-LV-08). It isn't stored; `LeaveService.getBalance()` computes it.
- **A request counts against the year of its `startDate`**, even when it runs into the next year.
- **`approverId` is set once, at submission**, to the first active manager up the chain (BR-LV-05). It doesn't change if the manager later becomes inactive.
- **Status only moves out of `PENDING`**:

```mermaid
stateDiagram-v2
  [*] --> PENDING : submit (days reserved)
  PENDING --> APPROVED : approve (reserved → used)
  PENDING --> REJECTED : reject (days released)
  PENDING --> CANCELLED : cancel by requester (days released)
```
*Nothing leaves APPROVED, REJECTED or CANCELLED (BR-LV-06).*

- **There are no committed migrations** yet: `prisma/migrations/` doesn't exist. See [open questions](open-questions.md).
