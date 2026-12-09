---
owner: rezaulrht
status: active
last_reviewed: 2026-12-09
---

# ADR-0004: PDFs are always built from Markdown, never written directly

Status: Accepted
Date: 2026-12-09 · Deciders: rezaulrht

## Context

Some readers want PDF documentation rather than Markdown in a repo: clients at handover, auditors, management, IT teams without repo access. `docs-engineering` now asks whether the user wants Markdown, PDF or both. The method depends on docs changing in the same PR as the code, and a PDF can't be reviewed or diffed.

## Options

A. Write PDF-bound documents directly as PDF (or Word, then export). Matches what the reader asked for, but nothing keeps it current, and it can't be reviewed in a PR.
B. Write Markdown as the single source and build PDFs from it with a script. Keeps the method intact; needs a build step and a browser.
C. Ask the user, and do A or B depending on the answer. Flexible, but makes "PDF only" docs that go stale by design.

## Decision

Option B, with Node, `marked`, `mermaid` and headless Chrome (via `puppeteer-core`) as the default build, because Chromium shapes Bangla correctly and renders Mermaid the way GitHub does. "PDF only" means the Markdown source still exists and only the PDFs are handed out. Every PDF footer carries version, build date and source commit. The skill ships a build script (`references/build-docs-pdf.mjs`) and an example config.

## Consequences

- The format question changes which follow-up questions are asked: location and docs site for Markdown; bundles, cover, paper, output location, confidentiality and Bangla font for PDF.
- Building PDFs needs npm packages and a browser; the skill must ask before installing anything.
- `docs-audit` flags committed PDFs older than their source docs.
- The build script must work with both older and newer `marked` renderer signatures, since the target repo picks the version.
