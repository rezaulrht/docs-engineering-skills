---
owner: rezaulrht
status: active
last_reviewed: 2026-12-08
---

# docs-engineering-skills

Ten agent skills that let an AI coding agent write, maintain and hand over software documentation for any app, in English or natural Bangla. They follow the method in *Software Documentation: The Life of a Feature*: write each document when a real problem calls for it, keep it next to the code, and change it in the same PR as the code.

[![examples/leave-app before and after a docs-engineering run: 17 docs files added next to unchanged code](docs/assets/leave-app-before-after.png)](examples/leave-app-documented/)

## Install

```bash
npx skills add rezaulrht/docs-engineering-skills                        # pick skills interactively
npx skills add rezaulrht/docs-engineering-skills --list                 # see what's inside
npx skills add rezaulrht/docs-engineering-skills --skill docs-engineering
npx skills add rezaulrht/docs-engineering-skills --all -a claude-code   # everything, for Claude Code
```

Install all ten if you can. `docs-engineering` works alone, using short fallback versions of the others, but each full skill does its job better.

## Quick start

In your repository, ask your agent:

> Document this repo using docs-engineering.

The agent will:

1. survey the code, config, git history and existing docs;
2. tell you the app's life stage (new, running or dormant) and size, with the numbers behind it;
3. ask a handful of questions the code can't answer, one at a time, each with a recommended answer, including whether you want Markdown, PDF or both (choosing PDF brings follow-up questions about which PDFs, the cover, paper size and where the files go);
4. show a gap report and a plan, and **wait for your approval**;
5. write the docs through the right lifecycle skill, then finish them for tone, diagrams, agent-readiness and drift.

To keep docs current from then on, add this line to your `AGENTS.md` or `CLAUDE.md`:

```markdown
Use the docs-companion skill on every change.
```

## The skills

| Skill | Kind | Use it when |
|---|---|---|
| [`docs-engineering`](skills/docs-engineering/SKILL.md) | Entry point | "Document this repo", "set up docs", "what docs do we need?" |
| [`docs-catchup`](skills/docs-catchup/SKILL.md) | Lifecycle | The app is live and the docs are missing or stale |
| [`docs-companion`](skills/docs-companion/SKILL.md) | Lifecycle | A new project is starting, and on every change, release and incident after that |
| [`docs-time-capsule`](skills/docs-time-capsule/SKILL.md) | Lifecycle | The app is being finished, shelved or handed off, or revived after a pause |
| [`docs-interview`](skills/docs-interview/SKILL.md) | Capability | The work needs facts only a person knows: owners, rule sources, past reasons, where secrets live |
| [`docs-diagrams`](skills/docs-diagrams/SKILL.md) | Capability | Structure or flow is easier to see than read: architecture, ERD, states, sequences |
| [`docs-voice`](skills/docs-voice/SKILL.md) | Capability | English docs should read like a careful person wrote them |
| [`docs-bangla`](skills/docs-bangla/SKILL.md) | Capability | Docs should be in natural Bangla, not translated line by line |
| [`docs-for-agents`](skills/docs-for-agents/SKILL.md) | Capability | AI agents need `AGENTS.md`, `CLAUDE.md`, Copilot or Cursor rules, `llms.txt`, citable IDs |
| [`docs-audit`](skills/docs-audit/SKILL.md) | Capability | You want to know where docs and code have drifted apart |

## How they fit together

```mermaid
flowchart TD
  user(["You: document this repo"]) --> eng["docs-engineering<br/>survey, classify, ask, plan"]
  eng <-->|questions| interview["docs-interview"]
  eng -->|new app| companion["docs-companion"]
  eng -->|running app| catchup["docs-catchup"]
  eng -->|dormant app| capsule["docs-time-capsule"]
  companion --> finish
  catchup --> finish
  capsule --> finish
  subgraph finish [Finishing passes on every document]
    direction LR
    voice["docs-voice<br/>or docs-bangla"] --> diagrams["docs-diagrams"] --> agents["docs-for-agents"] --> audit["docs-audit"]
  end
```
*`docs-engineering` decides which lifecycle skill to use; every document then goes through the same finishing passes.*

## PDF documentation

Some readers never open the repo: a client at handover, an auditor, management. When you ask for PDFs, `docs-engineering` still writes Markdown first and builds the PDFs from it with headless Chrome, so they can be rebuilt whenever the code changes. Each PDF gets a cover, a contents page, drawn Mermaid diagrams, an API reference table from `openapi.yaml`, an "Open items" appendix for anything not yet confirmed, and a footer with version, build date and source commit. Bangla PDFs use an embedded Bangla font. See [skills/docs-engineering/references/pdf-output.md](skills/docs-engineering/references/pdf-output.md).

Every lifecycle and capability skill also works on its own: "audit the docs", "write it in Bangla", "we're starting a new app", "put this project to sleep".

## How big the docs get

`docs-engineering` measures contributors, deployables, business areas and compliance needs, then aims for the matching tier.

| Size | Signals | Target |
|---|---|---|
| Small | 1–3 contributors, one deployable | Stage 1: README, architecture, ERD, OpenAPI, PR template, deployment guide, CHANGELOG |
| Medium | 4–10 contributors, several modules | + Stage 2: ADRs, glossary and rules, permission matrix, feature docs, runbooks, postmortems |
| Large | Many teams, services or clients; compliance | + Stage 3: docs site, CI doc checks, versioned contracts, service catalog, threat models, DR plan |

## See it on a real app

[`examples/leave-app`](examples/leave-app/) is a small Express + Prisma leave-approval API with no docs. [`examples/leave-app-documented`](examples/leave-app-documented/) is the same app after a `docs-engineering` run: README, architecture, ERD, rules with permanent IDs, backfilled ADRs, an OpenAPI spec, a Bangla architecture page and the open questions the code couldn't answer. The run and what it taught us are in [docs/testing/2026-12-08-leave-app.md](docs/testing/2026-12-08-leave-app.md).

## The book

The method comes from *Software Documentation: The Life of a Feature*, included in English ([reference/book-en.html](reference/book-en.html)) and Bangla ([reference/book-bn.html](reference/book-bn.html), *সফটওয়্যার ডকুমেন্টেশন: একটা ফিচারের শুরু থেকে শেষ*). Open either file in a browser.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Run `node scripts/check-skills.mjs` before opening a PR. Design decisions are in [docs/adr/](docs/adr/).

## License

[MIT](LICENSE)
