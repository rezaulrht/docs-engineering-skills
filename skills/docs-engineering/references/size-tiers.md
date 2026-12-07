# Size tiers

Every document is something the team now has to keep true. Aim for the tier the app needs today, and move up when the problem the next tier solves actually shows up.

## Measuring

| Signal | How to measure | Small | Medium | Large |
|---|---|---|---|---|
| Contributors | Distinct humans in `git shortlog -sne --since="12 months ago"` | 1–3 | 4–10 | More than 10, or several teams |
| Deployables | Separately deployed units: Dockerfiles, deploy configs, apps in a monorepo | 1 | 2–3 | 4 or more |
| Modules | Business areas (leave, payroll, billing), not technical layers. `src/routes`, `src/services` and `src/lib` together are one app, not three modules; count the areas those folders serve. | Up to about 5 | About 5–15 | More than 15 |
| Clients | Separate customers or tenants the user mentions, multi-tenant code | 1 | 1–3 | Many |
| Compliance | HIPAA, PCI DSS, GDPR, SOC 2, ISO 27001 mentioned in code, docs or by the user | None | None | Any |

**Rule:** take the tier that most signals point at. Compliance on its own moves an app to Large for the parts compliance touches (threat models, ownership policy, disaster recovery). If the signals split evenly, recommend the lower tier and say what would move it up.

Show the user the numbers next to the tier so they can disagree with a fact, not with a label.

## What each tier contains

### Stage 1: always, from day one

| Document | Reader and question |
|---|---|
| README with local setup | New developer: how do I run it within an hour? |
| User stories with Given/When/Then acceptance criteria | Developer and QA: when is this done, what do I test? |
| One-page architecture overview, diagram first | Newcomer: where does each part live, what talks to what? |
| Database schema and ERD, plus meanings the schema can't express | Developer: what does this column mean, which transitions are allowed? |
| OpenAPI spec | Frontend dev and CI: what is the contract? |
| PR template with Definition of Done | Reviewer, and whoever finds the PR through `git blame` |
| Deployment guide and `.env.example` | Whoever deploys when the usual person is away |
| CHANGELOG | Developers: what changed in which version? |

### Stage 2: when the team or the module count grows

| Document | Reader and question |
|---|---|
| ADRs | Future team: why was it done this way, what else was considered? |
| Glossary and numbered business rules | Everyone: what does this term mean, where did this rule come from? |
| Permission matrix | Reviewer, tester, client: who can do what? |
| Feature docs, one page per major module | Developer new to a module: where do I start? |
| Runbooks | On-call at 3 a.m.: what do I check, what do I run, whom do I call? |
| Postmortems | Team: what weakness let this happen, what are we changing? |
| Technical debt register | Lead: which shortcuts carry risk, and how urgent is each? |

### Stage 3: many teams, many services, many clients

| Document | Reader and question |
|---|---|
| Central documentation site (MkDocs, Docusaurus) | Anyone: where do I search? |
| Automated doc checks in CI (lychee, markdownlint, Redocly or Spectral) | Reviewer: did this PR break links or the spec? |
| Versioned API contracts | Client teams: which version am I on, what changed? |
| Service catalog | Everyone: which service does what, who owns it? |
| Threat models | Security reviewer: what can go wrong, what stops it? |
| Disaster recovery plan | Operators: how do we restore, how long, how much data loss? |
| Ownership and review policy | Leads: who reviews which docs, how often? |

## Moving up

Suggest the next tier when its problem appears, for example:

- The same "why is it like this?" question has been asked twice → start ADRs.
- A second team or a fifth developer joins → glossary, rules file, feature docs.
- The first production incident → runbook and postmortem.
- A second service or an external API consumer → versioned contracts, service catalog.
- A client asks for a security review → threat model, ownership policy.
