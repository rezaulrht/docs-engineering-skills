---
owner: rezaulrht
status: active
last_reviewed: 2026-12-08
---

# ADR-0002: One entry skill routes to lifecycle skills, with capability skills as finishing passes

Status: Accepted
Date: 2026-12-08 · Deciders: rezaulrht

## Context

Documenting an app depends on two things the user rarely states: what stage of life the app is in, and how big it is. A new app, a running app with stale docs and a dormant app need different work. Users shouldn't have to know which of ten skills to call.

## Options

A. One large skill that does everything. Simple to install, but far over the 500-line guideline, and an agent loads all of it for every small task.
B. Ten independent skills, and the user picks. Small skills, but users must understand the method to choose.
C. An entry skill (`docs-engineering`) that surveys, classifies, asks and plans, then routes to one of three lifecycle skills; six capability skills (interview, diagrams, voice, Bangla, agents, audit) are used by all of them.

## Decision

Option C. `docs-engineering` decides life stage and size from measured signals, shows the numbers, asks through `docs-interview`, and waits for plan approval before writing. It routes to `docs-companion` (new), `docs-catchup` (running) or `docs-time-capsule` (dormant), and finishes every document through the capability skills. Each lifecycle and capability skill also works when called directly.

## Consequences

- `docs-engineering` must name the other skills and carry fallbacks for any that aren't installed (`references/fallbacks.md`).
- Lifecycle skills accept the survey, tier, answers and open questions from `docs-engineering`, and must not survey or ask again.
- Descriptions must make the entry skill the obvious first choice for broad requests ("document this repo"), and the others for specific ones ("write it in Bangla", "audit the docs").
