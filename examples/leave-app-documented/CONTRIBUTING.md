---
owner: Dev One
status: active
last_reviewed: 2026-12-08
---

# Contributing

Docs change in the same PR as the code. Use the PR template; its Docs checklist follows this table.

| Change | Update |
|---|---|
| New feature | Feature doc (create docs/features/ when the first one is needed), user guide if users see it |
| API request or response | openapi.yaml |
| Database table or column | Migration, docs/data.md |
| Business rule | docs/rules/leave.md (the one place), tests that cite the rule |
| Role or permission | docs/rules/leave.md permission rules; a permission matrix once there are more than three roles |
| Big technical decision | New ADR in docs/adr/ |
| New environment variable | .env.example, docs/deployment.md |
| Production incident | Postmortem, runbook |
| Release | CHANGELOG.md, release notes |

Every doc starts with an `owner`, `status` and `last_reviewed` header. Pages not reviewed for six months get checked by their owner.

Commit messages follow Conventional Commits: `feat(leave): …`, `fix(balance): …`.
