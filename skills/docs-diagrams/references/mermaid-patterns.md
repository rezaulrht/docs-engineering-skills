# Mermaid patterns

Copy the pattern, replace every name with the real one from the code or glossary, and keep the caption line.

## C4 Context (flowchart form)

The plain `flowchart` form renders everywhere Mermaid does. The native `C4Context` type is still marked experimental in Mermaid, so prefer this.

```mermaid
flowchart LR
  staff(["Employees and managers"])
  hr(["HR admin"])
  hrms["HRMS<br/>leave requests and approvals"]
  mail["Email provider<br/>SMTP"]
  payroll["Payroll system<br/>(external)"]

  staff -->|request, approve| hrms
  hr -->|configure, report| hrms
  hrms -->|notifications| mail
  hrms -.->|monthly export, v2| payroll
```
*Context view. The payroll link is dotted because it is out of scope for v1.*

## C4 Container

```mermaid
flowchart LR
  user(["Browser"])
  subgraph hrms [HRMS]
    web["Frontend<br/>Next.js"]
    api["Backend API<br/>Express + Prisma"]
    worker["Notification worker<br/>Node"]
  end
  db[("PostgreSQL")]
  redis[("Redis<br/>cache and queue")]
  mail["SMTP provider"]

  user --> web --> api
  api --> db
  api --> redis
  worker --> redis
  worker -->|SMTP| mail
```
*Container view. Cache and queue share one Redis instance (TD-001).*

## ERD

```mermaid
erDiagram
  EMPLOYEE ||--o{ LEAVE_REQUEST : submits
  EMPLOYEE ||--o{ EMPLOYEE : manages
  LEAVE_TYPE ||--o{ LEAVE_REQUEST : "is of"
  EMPLOYEE ||--o{ LEAVE_BALANCE : has

  EMPLOYEE {
    uuid id PK
    string name
    uuid manager_id FK
  }
  LEAVE_REQUEST {
    uuid id PK
    uuid employee_id FK
    uuid leave_type_id FK
    date start_date
    date end_date
    int days "working days, not calendar days"
    enum status "PENDING, APPROVED, REJECTED, CANCELLED"
  }
  LEAVE_TYPE {
    uuid id PK
    string name
    int yearly_quota
  }
  LEAVE_BALANCE {
    uuid employee_id FK
    uuid leave_type_id FK
    int year
    int reserved_days
  }
```
*`days` counts working days. Status never moves back to PENDING.*

Relationship markers: `||` exactly one, `o|` zero or one, `}o` zero or more, `}|` one or more.

## State machine

```mermaid
stateDiagram-v2
  [*] --> PENDING : submit (days reserved, BR-LV-04)
  PENDING --> APPROVED : approve (days deducted)
  PENDING --> REJECTED : reject (days released)
  PENDING --> CANCELLED : cancel (days released)
  APPROVED --> [*]
  REJECTED --> [*]
  CANCELLED --> [*]
```
*Only PENDING can change. Every transition out of it is idempotent (ADR-004).*

## Sequence

```mermaid
sequenceDiagram
  actor E as Employee
  participant API as Backend API
  participant DB as PostgreSQL
  participant Q as Redis queue
  participant W as Worker
  participant M as SMTP

  E->>API: POST /api/v1/leaves
  API->>DB: check balance and overlap (BR-LV-01, BR-LV-02)
  API->>DB: insert request, reserve days
  API->>Q: enqueue notify(approver)
  API-->>E: 201 PENDING
  W->>Q: take job
  W->>M: send email to approver
```
*The API returns before the email is sent; email delay never blocks a request.*

## Workflow with branches

```mermaid
flowchart TD
  start([Request submitted]) --> active{Approver active?}
  active -- yes --> review[Reporting manager reviews]
  active -- no --> up[Goes to the approver's manager<br/>BR-LV-05]
  up --> review
  review --> decision{Decision}
  decision -- approve --> approved[Days deducted]
  decision -- reject --> rejected[Days released]
  approved --> notify[Employee emailed]
  rejected --> notify
```
*Inactive approvers are skipped automatically (BR-LV-05).*

## Syntax pitfalls

- Parentheses, slashes, colons or `#` inside a label: wrap the label in double quotes.
- `end` is a keyword in flowcharts; write `End` or quote it.
- `<br/>` makes a line break inside a node label.
- In `erDiagram`, attribute comments go in double quotes after the key.
- In `stateDiagram-v2`, transition labels follow ` : ` (space, colon, space).
- A node ID can't contain spaces; give it a short ID and put the readable text in the label: `api["Backend API"]`.
