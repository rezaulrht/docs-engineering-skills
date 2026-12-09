# The method

The shared rules behind every docs-* skill. Based on *Software Documentation: The Life of a Feature*.

## Three readers

| Reader | Their question | What serves them |
|---|---|---|
| The author, six months later | "Why did we do it this way?" | ADRs, "why" comments next to the code |
| A new teammate | "How does this work, where do I start?" | README, one-page architecture overview, glossary |
| A machine | "What's the contract, which rules must never break?" | OpenAPI spec, CI checks, agent instruction files |

Docs hold what code can't say: the business problem, the alternatives that lost, where each rule came from and who approved it, and what to do when the system breaks.

## When to write, when to skip

Write when:

- the same question has come up twice (the third time, answer with a link);
- a decision is expensive to reverse: database, auth scheme, API shape, deployment model;
- a mistake would cost money or data, or hurt someone: payroll, permissions, migrations, backups;
- a task is rare but critical: restoring production, renewing a certificate.

Skip when:

- the code and tests already make it clear (a plain CRUD screen needs no design doc);
- the information already exists somewhere else (link to it);
- nobody will read or update it.

## The life of a feature

Each document appears when a real problem calls for it.

| Stage | Documents | Key rules |
|---|---|---|
| 1. Listen | BRD, PRD, scope, decision log | BRD names no technology and has measurable goals. Scope has an explicit "not in this release" list. Decision log is one line per decision: date, decision, who. |
| 2. Understand | Glossary, business rules, user stories, NFRs | One meaning per term, reused as the code name. Rules get permanent IDs (`BR-LV-01`) and a source. Acceptance criteria in Given/When/Then. Every NFR has a number. |
| 3. Design | Architecture overview, ERD, permission matrix, OpenAPI | One page, diagram first, C4 Context and Container levels. Document what the schema means, not what it lists. Write the API spec before the code; error responses cite rule IDs. |
| 4. Decide | ADRs | One per costly-to-reverse decision or genuine disagreement. Include rejected options and consequences. Never delete; supersede. |
| 5. Build | Feature docs, comments, PR descriptions, commits | Feature doc links to rules, ADRs and API instead of repeating them. Comments explain why and cite IDs. PR: what, why, how verified, docs touched, deploy notes. Conventional Commits. |
| 6. Verify | Test cases, bug reports, UAT sign-off | Tests trace to acceptance criteria and rule IDs. Bugs have steps, expected, actual, root cause. A serious bug often yields an ADR and a regression test, each citing the previous ID. |
| 7. Release | Deployment guide, `.env.example`, rollback plan, release notes, CHANGELOG | Real commands, a check after each step. Expand → Migrate → Contract for schema changes. Release notes for users, CHANGELOG for developers (Keep a Changelog headings). |
| 8. Run | Runbooks, postmortems, tech debt register | Runbooks for someone woken at 3 a.m. Postmortems are blameless and end with actions that have owners and dates. |
| 9. Hand over | User guide, admin guide, known limitations, UAT sign-off, onboarding order | Task-based guides, no real personal data in screenshots. New developer's first PR is a docs fix. |

## Where docs live

| Place | What goes there |
|---|---|
| Repository | Anything that changes with the code: README, architecture, glossary, rules, ADRs, feature docs, OpenAPI, runbooks, CHANGELOG |
| Wiki | Business writing that business people write or read: BRD, PRD, meeting decisions, client-shared pages |
| Issue tracker | Work in flight: stories, acceptance criteria, bugs. Copy anything worth keeping into the repo before the ticket closes. |
| Docs site | A searchable site built from the repo's Markdown, once the team is large enough |

Default repository layout (create folders only when their first file exists):

```text
README.md
CHANGELOG.md
AGENTS.md
.env.example
openapi.yaml
.github/pull_request_template.md
docs/
  brd.md                   # unless business writing lives in the wiki
  scope.md                 # in / not in this release, and the decision log
  architecture.md          # one page; NFRs with numbers can go here
  data.md                  # ERD and what the schema can't say
  permissions.md           # once there is more than one role
  glossary.md
  rules/<area>.md          # BR-<AREA>-NN
  adr/NNNN-<slug>.md
  features/<module>.md
  deployment.md
  release-notes/<version>.md
  runbooks/<topic>.md      # RUNBOOK-NNN
  postmortems/YYYY-MM-DD-<slug>.md
  tech-debt.md             # TD-NNN
  open-questions.md
  onboarding.md
  TIME-CAPSULE.md          # only when the app is frozen
  revivals/YYYY-MM-DD.md   # one report per revival
```

User stories and their acceptance criteria live in the issue tracker. With no tracker, put the story in the PR description, and copy the criteria worth keeping into the feature doc.

## Who owns what

Every document has one named owner. A document the whole team owns gets updated by nobody.

| Role | Writes and maintains |
|---|---|
| Business analyst / PM | BRD, PRD, scope, glossary, business rules |
| Tech lead / architect | Architecture overview, major ADRs, permission matrix |
| Developer | Feature docs, smaller ADRs, OpenAPI, comments, PRs |
| QA | Test cases, bug reports, UAT |
| DevOps / on-call | Deployment guide, runbooks, postmortems |
| Support / technical writer | User and admin guides, known limitations |

## Metadata header

Every document starts with:

```yaml
---
owner: <name>
status: draft | active | deprecated | superseded
last_reviewed: YYYY-MM-DD
---
```

Pages with `last_reviewed` older than six months get read by their owner in a quarterly review and kept, updated or deleted.

Files whose format belongs to a tool don't get the header, because it would break or clutter them: `.github/pull_request_template.md` (it would appear in every PR), `CHANGELOG.md` (Keep a Changelog format), `AGENTS.md` and `CLAUDE.md` (loaded into every agent session), `llms.txt`, `openapi.yaml` and `.env.example`. Record their owners in `CODEOWNERS` or in the README's "Owner" section instead.

## Update matrix

| Change | Update |
|---|---|
| New feature | Story, feature doc, user guide |
| API request or response | `openapi.yaml` |
| Database table | Migration, ERD, feature doc's "Careful" section |
| Business rule | Rules file (the one place), affected tests |
| Role or permission | Permission matrix |
| Big technical decision | New ADR |
| New environment variable | `.env.example`, deployment guide |
| New or changed command, script, port or setup step | README, `AGENTS.md`, deployment guide |
| New dependency or lockfile change | Nothing, unless it's infrastructure (architecture overview, ADR) or a security fix (CHANGELOG `Security`) |
| Production incident | Postmortem, runbook |
| Release | CHANGELOG, release notes |

Docs change in the same PR as the code. A separate "update the docs" ticket rarely gets done.

When the matrix names a document that doesn't exist yet, don't create it just for this change. Put the fact where that document will be written from, and write the document when its stage arrives: env vars stay in `.env.example` and the README until the deployment guide is written at the first release; user-facing features are listed in the CHANGELOG until the user guide is written at handover.

## Definition of Done

A change is done when:

- [ ] acceptance criteria are met
- [ ] tests pass
- [ ] code is reviewed
- [ ] business rule IDs are cited in code and tests
- [ ] `openapi.yaml` is updated for any API change
- [ ] the feature doc is updated
- [ ] an ADR is written if a costly-to-reverse decision was made
- [ ] the PR states the migration and rollback path
- [ ] new env vars are in `.env.example`
- [ ] a CHANGELOG entry is added

## Four kinds of page (Diátaxis)

Give each page one job.

| Kind | Job | Example |
|---|---|---|
| Tutorial | Learning by doing | "Run the app locally on your first day" |
| How-to guide | Steps for one task | "Add a new leave type" |
| Explanation | The reasons behind a design | "Why balance is reserved at submission" |
| Reference | Facts to look up | OpenAPI, glossary, env var list |

## Using AI for docs

AI drafts; a person approves. Anything about business rules, permissions or money is checked by someone who knows the actual policy, because a plausible rule that doesn't match the client's policy is the most expensive kind of wrong.
