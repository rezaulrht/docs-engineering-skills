---
owner: rezaulrht
status: active
last_reviewed: 2026-12-08
---

# Contributing

Thanks for helping. This repo documents itself with the same method its skills teach, so changes to skills come with the matching doc changes in the same PR.

## Before you open a PR

```bash
node scripts/check-skills.mjs
```

It must print `✓ 10 skills checked`. It fails on a missing or mismatched `name`, a short `description`, a `SKILL.md` over 500 lines, a broken relative link, or a shared file that differs between skills.

## Shared files

`templates.md` and `method.md` exist in several skills so each skill works when installed alone ([ADR-0001](docs/adr/0001-self-contained-skills.md)). The canonical copies are in `skills/docs-engineering/references/`. Edit those, then copy:

```bash
for s in docs-catchup docs-companion docs-time-capsule; do cp skills/docs-engineering/references/templates.md skills/$s/references/; done
for s in docs-catchup docs-companion; do cp skills/docs-engineering/references/method.md skills/$s/references/; done
```

If you change a rule that `skills/docs-engineering/references/fallbacks.md` summarises, update the fallback too.

## Writing skills

- Name: kebab-case, `docs-` prefix, never "claude" or "anthropic". The folder name and the frontmatter `name` match.
- `description`: one or two sentences that say when to use the skill, with phrases a user would actually type.
- Keep `SKILL.md` focused (under about 500 lines). Long material (templates, examples, checklists) goes in `references/`.
- Write in your own words. Don't paste long passages from the books in `reference/`.
- Follow `docs-voice` for English and `docs-bangla` for Bangla.

## Testing a change

Run the affected skill on `examples/leave-app` (copy it somewhere first, so the example stays undocumented) and compare with `examples/leave-app-documented`. Record anything the run taught you in a new report under `docs/testing/`.

## What to update

| Change | Update |
|---|---|
| New or renamed skill | README skill table and diagram, `scripts/check-skills.mjs` if it shares files, CHANGELOG |
| Skill behaviour | The skill's `SKILL.md` or references, its fallback in `docs-engineering`, CHANGELOG |
| Shared template or method | Canonical file, then the copies |
| Structural choice (layout, routing, packaging) | New ADR in `docs/adr/` |
| Release | CHANGELOG (Keep a Changelog), a git tag `vX.Y.Z` |

Commit messages follow Conventional Commits: `feat(docs-audit): …`, `fix(docs-bangla): …`, `docs: …`.
