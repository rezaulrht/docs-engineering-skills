# Build brief: docs-engineering skills

This brief is the full specification for a public GitHub repository of agent skills about software documentation. Everything you need is in this file and in the `reference/` folder. The person who wrote it planned the work in another conversation you cannot see, so do not assume any context beyond what is written here.

## 1. What we are building

A repository of **10 agent skills** that help an AI coding agent create, maintain and hand over software documentation for any app, in English or in natural Bangla. Anyone can install them with:

```bash
npx skills add <owner>/<repo>                        # pick skills interactively
npx skills add <owner>/<repo> --list                 # see what's inside
npx skills add <owner>/<repo> --skill docs-engineering
npx skills add <owner>/<repo> --all -a claude-code   # everything, for Claude Code
```

The `npx skills` CLI (vercel-labs/skills) discovers every `SKILL.md` under a top-level `skills/` folder. Each skill is a folder with a `SKILL.md` (YAML frontmatter with `name` and `description`, then instructions) and optional `references/` files. Check the CLI's current README before you finish, in case the discovery rules changed.

The method behind every skill comes from a book in `reference/`:

- `reference/book-en.html`: *Software Documentation: The Life of a Feature* (English)
- `reference/book-bn.html`: *সফটওয়্যার ডকুমেন্টেশন: একটা ফিচারের শুরু থেকে শেষ* (Bangla)

Read the English book in full before writing any skill. Read the Bangla book before writing `docs-bangla`. The skills should teach an agent to do what the book teaches a person to do. Write the skills in your own words; do not paste long passages from the book.

## 2. The skills

| # | Name | Kind | One-line job |
|---|---|---|---|
| 1 | `docs-engineering` | Super skill (entry point) | Surveys the app, sizes it, asks questions, plans the docs, and routes work to the other skills |
| 2 | `docs-catchup` | Lifecycle | Documents a running app that has missing or stale docs, without stopping development |
| 3 | `docs-companion` | Lifecycle | Keeps a new app documented from kickoff through every change, release and incident |
| 4 | `docs-time-capsule` | Lifecycle | Freezes a finished or dormant app for a future reader, and later revives it |
| 5 | `docs-interview` | Capability | Asks the user questions: one at a time, with a recommended answer, only when the code can't answer |
| 6 | `docs-diagrams` | Capability | Decides where a diagram helps and writes it as Mermaid text |
| 7 | `docs-voice` | Capability | Makes English docs read like a careful human wrote them |
| 8 | `docs-bangla` | Capability | Writes natural Bangla documentation, never literal translation |
| 9 | `docs-for-agents` | Capability | Makes docs usable by AI agents: AGENTS.md / CLAUDE.md, llms.txt, citable rule IDs |
| 10 | `docs-audit` | Capability | Finds drift between docs and code, stale pages, broken links, missing updates |

Naming rules: kebab-case, the `docs-` prefix on all of them, and never the words "claude" or "anthropic" in a skill name.

The `description` field in each `SKILL.md` decides when an agent uses the skill. Write it as one or two sentences that say *when* to use the skill, with the trigger phrases a user would actually type ("document this repo", "write the docs", "we're starting a new app", "put this project to sleep", "write it in Bangla").

## 3. The method every skill shares

These ideas come from the book. Put the parts each skill needs into its `SKILL.md` or its `references/` folder. Each skill must still work if it is installed alone, so a skill may repeat a short version of a shared rule.

### 3.1 Three readers

Documentation answers a question someone will ask later. The asker is one of:

- the author six months later ("why did we do it this way?"), served by ADRs and "why" comments;
- a new teammate ("how does this work, where do I start?"), served by README, a one-page architecture overview and a glossary;
- a machine ("what's the contract, which rules must never break?"), served by OpenAPI specs, CI checks and agent instruction files.

Docs should hold what code can't say: purpose, rejected alternatives, where each business rule came from and who approved it, and how to operate the system when it breaks. Never restate what the code already says clearly.

### 3.2 When to write, when to skip

Write when the same question came up twice, a decision is expensive to reverse, a mistake would cost money, data or harm someone, or a task is rare but critical. Skip when the code and tests already make it clear, the information exists elsewhere (link instead), or nobody will read or update it. A wrong document is worse than none, so every document needs a way to stay current.

### 3.3 Size tiers

`docs-engineering` classifies the app, then aims for the matching tier.

| Size | Signals | Target |
|---|---|---|
| Small | 1–3 contributors, one deployable, few modules | Stage 1 |
| Medium | 4–10 contributors, several modules, 1–2 services | Stage 1 + 2 |
| Large | Many teams or services, many clients, compliance needs | Stage 1 + 2 + 3 |

- **Stage 1 (always):** README with local setup, user stories with acceptance criteria, one-page architecture overview, database schema and ERD, OpenAPI spec, PR template, deployment guide, CHANGELOG.
- **Stage 2:** ADRs, glossary and numbered business rules, permission matrix, feature docs, runbooks, postmortems, technical debt register.
- **Stage 3:** central documentation site, automated doc checks in CI, versioned API contracts, service catalog, threat models, disaster recovery plan, ownership and review policy.

Measure the signals (git contributors, number of packages or services, deploy configs, module count) and show the numbers to the user with the proposed tier.

### 3.4 The life of a feature

Each document appears when a real problem calls for it:

1. **Listen:** BRD (why, with measurable goals), PRD (what), scope with an explicit "not in this release" list, a one-line-per-decision log.
2. **Understand:** glossary (one meaning per business term, reused as code names), business rules with permanent IDs like `BR-LV-01` and a source for each, user stories with Given/When/Then acceptance criteria, NFRs with numbers.
3. **Design:** one-page architecture overview with a diagram first (C4 Context and Container levels are usually enough), ERD plus the meanings the schema can't express, permission matrix, OpenAPI spec written before the code.
4. **Decide:** an ADR for every decision that is costly to reverse, with the rejected options and the consequences. ADRs are never deleted; new ones supersede old ones.
5. **Build:** one-page feature doc per major module that links to rules, ADRs and API instead of repeating them; comments that explain *why* and cite rule and ADR IDs; PR descriptions with what, why, how verified, docs touched, deploy notes; Conventional Commits.
6. **Verify:** test cases traced to acceptance criteria and rule IDs; bug reports with steps, expected, actual and root cause. A serious bug often produces a new ADR and a regression test, each citing the previous ID.
7. **Release:** a deployment guide with real commands and a check after each step; `.env.example` with every variable and no secrets; Expand → Migrate → Contract for database changes; a rollback plan; release notes for users kept separate from the developer CHANGELOG (Keep a Changelog headings).
8. **Run:** runbooks written for someone woken at 3 a.m. (symptoms, checks, fix, how to confirm, when to escalate); blameless postmortems ending with actions that have owners and dates; a technical debt register.
9. **Hand over:** user and admin guides (task-based, no real personal data in screenshots), known limitations, UAT sign-off, and an onboarding reading order for new developers.

### 3.5 Keeping docs alive

- Docs live next to the code when they change with the code; business writing can live in a wiki; in-flight work stays in the issue tracker.
- Docs change in the same PR as the code.
- Every document starts with metadata:

  ```yaml
  ---
  owner: <name>
  status: draft | active | deprecated | superseded
  last_reviewed: YYYY-MM-DD
  ---
  ```

- Business rules live in exactly one file; everything else cites their IDs.
- An update matrix says which change touches which document:

  | Change | Update |
  |---|---|
  | New feature | Story, feature doc, user guide |
  | API request or response | openapi.yaml |
  | Database table | Migration, ERD, feature doc |
  | Business rule | Rules file, affected tests |
  | Role or permission | Permission matrix |
  | Big technical decision | New ADR |
  | New environment variable | .env.example, deployment guide |
  | Production incident | Postmortem, runbook |
  | Release | CHANGELOG, release notes |

- The Definition of Done includes documentation: acceptance criteria met, tests pass, code reviewed, rule IDs cited, OpenAPI updated, feature doc updated, ADR written if needed, migration and rollback path in the PR, new env vars in `.env.example`, CHANGELOG entry added.

### 3.6 Templates

Appendix A of the book has README, ADR, feature doc, PR and postmortem templates. Put them in `references/templates.md` inside every skill that writes those documents, and add templates for: BRD, scope, glossary, business rules file, runbook, deployment guide, release notes and the time-capsule document.

## 4. Each skill in detail

### 4.1 `docs-engineering` (super skill)

The entry point. Users run it first ("document this app", "set up docs for this repo").

Steps:

1. **Survey** the repository: structure, languages and frameworks, dependency files, schema and migration files, routes or handlers, env usage, CI config, git history (contributors, age, last commit date), existing docs and their freshness.
2. **Classify** the app:
   - Life stage: *new* (little or no code), *running* (active commits), or *dormant* (no meaningful commits for months, or the user says so).
   - Size: small / medium / large, using §3.3, with the measured signals.
3. **Ask** the questions the code can't answer, through `docs-interview`: audience, language (English, Bangla, or both), where docs should live, owners, and anything stage-specific.
4. **Plan:** show a gap report (what exists, what's missing, what's stale) and the documents it proposes to write, grouped by tier. Wait for the user's approval before writing.
5. **Route** to `docs-companion` (new), `docs-catchup` (running) or `docs-time-capsule` (dormant).
6. **Finish every document** through the capability skills: `docs-voice` or `docs-bangla` for tone, `docs-diagrams` where a picture helps, `docs-for-agents` for AI readiness, and `docs-audit` as a final check.
7. **Report** what was written, what is still open, and the questions that remain unanswered.

The super skill must name the other skills and tell the agent to load them when they are installed. If one isn't installed, it uses a short fallback version of that skill's core rules that you include in its own `references/fallbacks.md`.

### 4.2 `docs-catchup` (running app)

1. Survey and produce a gap report against the target tier.
2. Draft the missing Stage 1 documents first: README, architecture overview, `.env.example`, an OpenAPI spec reconstructed from the routes, a PR template.
3. Extract glossary terms and business rules from the code (validation logic, enums, status transitions, permission checks). Mark each one `inferred — confirm with owner`. Never invent a rule's source or approver.
4. Backfill ADRs for the three to five biggest past decisions, using git history plus interview questions.
5. Install the habits: Definition of Done in the PR template, metadata headers, the update matrix, and an `AGENTS.md`.
6. Avoid blocking development: write docs in small PRs, one area at a time.

### 4.3 `docs-companion` (new app, whole life)

Follows §3.4 stage by stage, and knows which stage the project is in.

- **Kickoff:** short BRD, scope with "not in this release", decision log, empty glossary and rules file, `AGENTS.md`.
- **Every change:** consult the update matrix and update the affected docs in the same change. Write an ADR for costly decisions. Keep acceptance criteria in Given/When/Then.
- **Release:** deployment guide, rollback plan with Expand → Migrate → Contract, release notes separate from the CHANGELOG.
- **Incidents:** runbook and blameless postmortem.
- **Growth:** suggest moving up a tier when the signals appear.

Tell users to add one line to their project's `AGENTS.md` or `CLAUDE.md` ("Use the docs-companion skill on every change") so the skill stays active for the whole project.

### 4.4 `docs-time-capsule` (finished or dormant app)

Two modes.

**Freeze** writes `docs/TIME-CAPSULE.md` plus supporting files:

- how to run it today: exact runtime and database versions, key package versions, DB dump and restore commands;
- the last known good deploy (commit, date, where);
- where accounts, domains, hosting, DNS and secrets live: names and locations only, never values;
- known limitations and open technical debt;
- risks with dates: dependencies near end-of-life, certificates, API keys and domains that will expire;
- a "read this first" order for whoever comes back.

**Revive** checks the capsule against reality before any new work: does it still build, which dependencies or external APIs changed, which credentials expired. It updates the capsule and reports what broke.

### 4.5 `docs-interview`

Rules for asking the user questions:

- Look first, ask second. Never ask what the code, config or git history already answers.
- Ask one question at a time, each with a recommended answer the user can accept as is.
- Ask at checkpoints, not continuously: at the start (audience, language, scope, location), before writing business rules (source, owner), before backfilling ADRs (why a past decision was made), before freezing (accounts, secret locations, renewal dates).
- Never guess business rules, rule sources, owners or secrets. If there's no answer, mark the item "to confirm" and move on.
- Keep a running list of open questions and include it in the final report.

### 4.6 `docs-diagrams`

- Use a diagram when it explains structure or flow better than prose: architecture (C4 Context and Container), ERD, state machines, sequence diagrams for multi-party flows, workflows with branches.
- Skip diagrams for simple lists or linear steps.
- Write every diagram as Mermaid text in the Markdown file so it is versioned and reviewed like code. Never commit a diagram only as an image.
- Label every box with real names from the code and the glossary. Keep one idea per diagram. Add a one-line caption that says what to notice.

### 4.7 `docs-voice` (English tone)

Write your own rules, based on the patterns below, for documentation that reads like a careful human wrote it.

- Answer first, then explain. Be specific: numbers, names, real commands.
- Avoid the common AI-writing patterns: "not X but Y" contrasts that set up a claim nobody made; one-line closers that restate the paragraph; forced lists of three; dashes used as all-purpose connectors; inflated words (crucial, pivotal, robust, seamless, delve, leverage); bold labels on every list item; Title Case headings (use sentence case); chat leftovers ("I hope this helps", "Let me know").
- Keep reference docs neutral and plain. Keep tutorials friendly and direct.
- If a separately installed `humanizer` skill is available, the agent may also run it, but `docs-voice` must work on its own.

### 4.8 `docs-bangla`

The rules for natural Bangla, learned while writing the Bangla edition of the book:

- Write in Bangla's own rhythm. Never translate sentence by sentence from English.
- Use Bangla script for everyday words people say aloud (ফিচার, টিম, কোড, ডেভেলপার, ক্লায়েন্ট, রিলিজ, বাগ, টেস্ট, ডেটাবেজ). Keep document types, tool names, code, file names and IDs in English (README, ADR, OpenAPI, runbook, Redis, `BR-LV-01`).
- Titles must sound like Bangla titles. "একটা ফিচারের শুরু থেকে শেষ" works; "একটি Feature-এর জীবন" is a literal translation and doesn't.
- Choose one form of address for the whole document (তুমি for friendly guides, আপনি for client-facing docs) and keep it.
- Never apply fake italics to Bangla text; Bangla fonts have no true italic. Use Bangla digits in prose meant for Bangla readers; keep code, versions and IDs in Latin digits.
- Apply the same anti-AI patterns as `docs-voice` in their Bangla forms: no "X নয়, Y" formula when nobody claimed X, no dashes everywhere, no closing one-liners, no inflated adjectives.
- Include before/after examples in `references/examples.md`. The Bangla book in `reference/book-bn.html` is a good source of "after" examples.

### 4.9 `docs-for-agents`

- Write a short `AGENTS.md` at the repository root: what the project is, where to start reading, test and build commands, and three to five rules that must never be broken. Link to docs instead of repeating them.
- If the user's tools need them, also create pointers for `CLAUDE.md`, `.github/copilot-instructions.md` or `.cursor/rules/`, each pointing back to `AGENTS.md`.
- Optionally generate `llms.txt` listing the most important docs.
- Make docs easy for agents to cite: stable rule IDs, ADR numbers, one topic per file, descriptive file names.

### 4.10 `docs-audit`

- Compare docs with code: API routes vs OpenAPI, env vars used vs `.env.example`, schema vs ERD and data docs, rule IDs cited in code vs the rules file.
- Flag pages whose `last_reviewed` is older than six months, documents with no owner, and broken internal links.
- Check the update matrix against recent commits: for each change type found, was the matching doc updated?
- Output a short report sorted by risk, with a suggested fix for each item. Never silently rewrite docs during an audit.

## 5. Repository layout

```
<repo>/
├── README.md                 # what it is, install commands, the 10 skills, how they fit together
├── LICENSE                   # MIT unless the owner says otherwise
├── CHANGELOG.md              # Keep a Changelog format, starting at 0.1.0
├── CONTRIBUTING.md
├── AGENTS.md                 # for agents working on this repo itself
├── reference/
│   ├── book-en.html
│   └── book-bn.html
├── skills/
│   ├── docs-engineering/
│   │   ├── SKILL.md
│   │   └── references/ (fallbacks.md, size-tiers.md, …)
│   ├── docs-catchup/
│   ├── docs-companion/
│   ├── docs-time-capsule/
│   ├── docs-interview/
│   ├── docs-diagrams/
│   ├── docs-voice/
│   ├── docs-bangla/
│   ├── docs-for-agents/
│   └── docs-audit/
└── examples/
    └── leave-app/            # a tiny sample app used to test the skills
```

Optionally, also make the repo installable as a Claude Code plugin marketplace (a `.claude-plugin/` folder with a marketplace manifest) so Claude Code users can add it with `/plugin`. Check the current Claude Code plugin documentation for the exact manifest format before adding it.

## 6. How to work

1. Read this brief and the English book. Then propose the `description` line for all 10 skills and wait for the owner's OK.
2. Build `docs-engineering` and `docs-interview` first, since everything else depends on them.
3. Build the three lifecycle skills, then the remaining capability skills.
4. Build `examples/leave-app`: a minimal Express + Prisma app with leave requests, approvals and a status enum, and no docs. Test the skills on it:
   - run `docs-engineering` on it as a *running* app and check the output against §3 and §4;
   - run `docs-audit` after deliberately making one doc stale;
   - run `docs-bangla` on one generated doc and check it against §4.8.
   Fix the skills based on what you see.
5. Keep each `SKILL.md` focused, ideally under about 500 lines. Move long material (templates, examples, checklists) into `references/`.
6. Write the README last. Include the install commands from §1, a table of the 10 skills, a short diagram of how the super skill routes to the others, and a "quick start" ("run docs-engineering in your repo").
7. Document this repository with its own method: a CHANGELOG entry per release, an ADR for any significant structural choice (put them in `docs/adr/`), and metadata headers on its docs.

## 7. Questions to ask the owner before you start

Ask these one at a time, each with your recommended answer:

1. Repository name (suggestion: `docs-engineering-skills`) and GitHub owner.
2. License (suggestion: MIT).
3. The default stack for examples and commands (suggestion: Node.js with Next.js, Express and Prisma, since that's what the book uses).
4. Default documentation language when the user doesn't say (suggestion: English, with Bangla offered at the start).
5. Whether to add the Claude Code plugin marketplace manifest now or later (suggestion: later, after the skills are tested).
