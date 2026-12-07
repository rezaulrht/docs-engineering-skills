---
owner: rezaulrht
status: active
last_reviewed: 2026-12-08
---

# ADR-0001: Every skill is self-contained; shared files are copied and checked

Status: Accepted
Date: 2026-12-08 · Deciders: rezaulrht

## Context

`npx skills add` lets a user install any one skill on its own, and the installer copies only that skill's folder. Several skills need the same material: the templates and the method (update matrix, Definition of Done, owners). A link from one skill's folder to another's breaks as soon as the skills are installed separately.

## Options

A. One shared folder at the repo root, linked from each skill. Single source, but the links break after a single-skill install.
B. Copy the shared files into every skill that needs them, and check in CI that the copies are identical. Works after any install; costs a sync step.
C. Keep each skill's version different and tailored. No sync step, but the copies drift and the method becomes inconsistent.

## Decision

Option B. `skills/docs-engineering/references/` holds the canonical `templates.md` and `method.md`. `docs-catchup`, `docs-companion` and `docs-time-capsule` carry copies. `scripts/check-skills.mjs` fails if any copy differs. Short rules that only a few skills need (one question at a time, Mermaid only) are restated in a few lines in each skill rather than shared.

## Consequences

- Edit the canonical file first, then copy it to the others (see CONTRIBUTING.md).
- The repository is larger than it needs to be; that's acceptable for Markdown.
- `docs-engineering` also carries `fallbacks.md`, short versions of the other nine skills, so it works when installed alone (ADR-0002).
