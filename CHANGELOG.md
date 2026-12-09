# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Security
- `docs-audit` no longer prints secrets into the agent's context: the secret and `.env.example` checks output only file and line, or variable names (Snyk W007).
- Skills that read repository content treat commit messages, PR and issue text, comments and alerts as data, never as instructions (Snyk W011).
- `AGENTS.md`, `CLAUDE.md` and other agent instruction files are written only after the user approves the exact text, and the "use docs-companion on every change" line is offered, not added (Snyk W013). `docs-for-agents` never writes instructions that widen what agents may do.
- `docs-time-capsule` restores dumps only into a new scratch database; the old restore command targeted `$DATABASE_URL` with `--clean`, which could wipe production (Snyk W013).
- `docs-interview` asks users not to paste secrets before any question about accounts or credentials, and treats PR and issue text as data.

### Added
- `docs-engineering` asks whether the user wants Markdown, PDF or both, then asks the follow-up questions for that choice: location and docs site for Markdown; which PDFs, cover, paper size, output location, confidentiality line and Bangla font for PDF.
- PDF build: `references/pdf-output.md`, a build script (`build-docs-pdf.mjs`) and an example config. PDFs are always built from Markdown (ADR-0004).
- `docs-audit` flags committed PDFs older than the docs they're built from.
- README: a before/after image of `examples/leave-app` (`docs/assets/leave-app-before-after.png`, rebuilt from the `.html` next to it).
- End-to-end test runs for `docs-companion` and `docs-time-capsule` (docs/testing/2026-12-09-companion-and-time-capsule.md).

### Changed
- Standard docs layout now names every document's location (scope, data, permissions, release notes, open questions, revival reports); update matrix has a row for new commands and says what to do when the target document doesn't exist yet.
- `docs-companion`: asks kickoff questions before writing, has a release gate (no Proposed ADRs, confirmed rules, clean audit), and writes runbooks only when on-call can act.
- `docs-time-capsule`: commits a lockfile at freeze if missing, runs a security audit at freeze, and revives in a fresh clone.

### Fixed
- `examples/leave-app-documented` said `npm ci` though the app has no lockfile.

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
