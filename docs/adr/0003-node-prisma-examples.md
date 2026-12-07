---
owner: rezaulrht
status: active
last_reviewed: 2026-12-08
---

# ADR-0003: Templates use Node.js + Prisma as worked examples, marked as examples

Status: Accepted
Date: 2026-12-08 · Deciders: rezaulrht

## Context

The method says deployment guides and READMEs must give real commands, not "migrate the database". Templates with only placeholders don't show what a good command line looks like. But the skills must work on any stack.

## Options

A. Placeholders only (`<install command>`). Stack-neutral, but gives the agent no model of a good answer.
B. Examples in several stacks side by side. Complete, but templates triple in length.
C. One default stack, marked as an example, with an instruction to replace it with the target repo's commands.

## Decision

Option C, with Node.js, Express, Next.js and Prisma as the default, matching the book and `examples/leave-app`. Every template that shows commands says "e.g. for Node + Prisma; use the repo's real commands". Survey and audit references give search patterns for Python, Ruby, Go and others as well.

## Consequences

- An agent on another stack must swap commands; `docs-audit` flags commands in docs that don't exist in the repo, which catches a missed swap.
- A new app with no stack yet gets Node examples until the team picks one.
