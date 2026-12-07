# AGENTS.md

## Project
A collection of 10 agent skills for software documentation, installable with `npx skills add rezaulrht/docs-engineering-skills`. The method comes from the book in reference/ (book-en.html; book-bn.html for Bangla). Read README.md, then docs/adr/ for why the repo is laid out this way.

## Where things are
- skills/<name>/SKILL.md: one skill each; long material in skills/<name>/references/
- skills/docs-engineering/references/: canonical templates.md and method.md (copied into other skills)
- examples/leave-app: test app with no docs; keep it that way
- examples/leave-app-documented: expected output of a docs-engineering run
- docs/testing/: test reports

## Commands
node scripts/check-skills.mjs   # must pass before any PR
cd examples/leave-app && npm test

## Rules
- Edit templates.md and method.md in skills/docs-engineering first, then copy them (see CONTRIBUTING.md); the check fails if copies differ.
- Skill names: kebab-case, docs- prefix, never "claude" or "anthropic"; folder name equals frontmatter name.
- Never add docs to examples/leave-app; it is the "before" state.
- Don't paste long passages from the books; write skills in your own words.
- Every behaviour change updates the skill's fallback in skills/docs-engineering/references/fallbacks.md and the CHANGELOG.
