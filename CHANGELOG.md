# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- README: a before/after image of `examples/leave-app` (`docs/assets/leave-app-before-after.png`, rebuilt from the `.html` next to it).

## [0.1.0] - 2026-12-08

### Added
- Ten skills under `skills/`: `docs-engineering` (entry point), `docs-catchup`, `docs-companion`, `docs-time-capsule`, `docs-interview`, `docs-diagrams`, `docs-voice`, `docs-bangla`, `docs-for-agents`, `docs-audit`.
- Shared templates for README, BRD, scope, glossary, business rules, user story, architecture, ADR, feature doc, PR, deployment guide, `.env.example`, runbook, postmortem, release notes, CHANGELOG, tech debt, onboarding and time capsule.
- `examples/leave-app`, a small Express + Prisma app with no docs, and `examples/leave-app-documented`, the same app after a `docs-engineering` run.
- `scripts/check-skills.mjs`: checks frontmatter, names, length, links and that shared files are identical.
- ADR-0001 to ADR-0003 and the first test report in `docs/`.
- Both editions of *Software Documentation: The Life of a Feature* in `reference/`.

### Fixed
- `docs-voice` wasn't discovered by `npx skills add`: an unquoted `: ` in its description broke the YAML frontmatter. `scripts/check-skills.mjs` now fails on unquoted `: ` or ` #` in frontmatter values.
