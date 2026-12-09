# PDF output

Some readers will never open the repository: a client signing off a handover, an auditor, a manager, the IT team that inherits the app. They want a PDF. This file covers the questions to ask, what goes in each PDF, how to build it, and how to check it.

## The rule: Markdown is the source, the PDF is a build

Always write the Markdown first and build the PDF from it. Never edit a PDF by hand, and never write a document only as a PDF.

- Markdown is reviewed in PRs, diffs line by line, and changes with the code. A hand-made PDF does none of that, and goes stale without anyone noticing.
- A built PDF can be rebuilt in seconds when the code changes.
- Every page footer shows the version, the build date and the source commit, so a reader holding an old printout can tell it's old.

"PDF only" therefore means: the Markdown source lives in the repo (recommend `docs/`), and only the PDFs are handed out.

## The questions

Ask these after the user picks PDF or both, through `docs-interview`: one at a time, each with a recommended answer. Look first, and skip any question the repo already answers.

| # | Question | Look first | Recommended answer |
|---|---|---|---|
| 1 | Which PDFs, and what goes in each? | The audience answer; which docs exist or are planned | One PDF per audience, using the bundles below. For a single external reader (a client), one handover PDF. |
| 2 | What goes on the cover? | `name` and `version` in `package.json` (or equivalent), `author` and `LICENSE` for the organisation, a logo in `public/`, `assets/` or `docs/images/` | Project name, document title, version, date, organisation. Use a logo only if the user names a file. |
| 3 | Paper size? | The audience's country, if known | A4, unless the readers are in the US or Canada (Letter). |
| 4 | Where should the PDF files go? | `.gitignore`, CI config, release workflow | Built to `dist/docs/` and not committed, rebuilt by `npm run docs:pdf`, and attached to each release if releases exist. Commit PDFs only if the readers get them from the repo itself. |
| 5 | Should each page carry a confidentiality line? | Whether the audience is outside the team | For external readers: "Confidential: prepared for <client>". For internal readers: none. |
| 6 | Which Bangla font? (only if a PDF contains Bangla) | Fonts the repo already ships; fonts installed on the build machine | Noto Sans Bengali (free, full conjunct support), embedded in the PDF. |

Don't ask about the toolchain. Check what's installed (see [Build](#build)) and state your choice in the plan, together with anything that needs installing. Installing packages needs the user's approval.

## What goes in each PDF

Suggested bundles. Adjust them to the documents that actually exist; a PDF never includes a document only to fill a section.

| PDF | Readers | Contents, in order |
|---|---|---|
| Developer handbook | New developers, the next team | README, onboarding order, architecture, data (ERD), glossary, business rules, ADRs, feature docs, API reference, deployment guide |
| Handover pack | Client, client IT | User guide, admin guide, known limitations, UAT sign-off, support and access (locations only, never secret values), release notes |
| Operations pack | On-call, IT | Deployment guide, environment variables, runbooks, disaster recovery plan |
| Time capsule | Whoever revives the app | `docs/TIME-CAPSULE.md`, then its read-this-first list |
| Business pack | Client management | BRD, scope with "not in this release", decision log, glossary, business rules |

Never put these in a PDF for external readers: `AGENTS.md`, `CLAUDE.md`, PR templates, the open questions list (use the "Open items" appendix instead), internal hostnames, IP addresses, account emails, or anything a postmortem says about named people.

## Adapting Markdown for print

The build script does most of this. Check that it happened.

- **Links between docs in the same PDF** become links to that section. Links to docs *not* in the PDF become plain text naming the file, since a reader can't follow them.
- **Mermaid diagrams** are drawn, not left as code.
- **OpenAPI** becomes a readable endpoint table (method, path, summary, responses). Never print raw YAML.
- **Metadata headers** aren't printed. A document with `status: draft` gets a "Draft" label under its title.
- **`to confirm` items** are collected into an "Open items" appendix at the end, so readers know what isn't settled yet.
- **Wide tables and long code lines** wrap. If a table still overflows, split it in the Markdown rather than shrinking the font.

## Build

### Look first

| Check | Command |
|---|---|
| Chrome or Edge installed? | Windows: `Test-Path "C:\Program Files\Google\Chrome\Application\chrome.exe"`, or the Edge path under `C:\Program Files (x86)\Microsoft\Edge\Application\`. macOS: `/Applications/Google Chrome.app`. Linux: `which google-chrome chromium chromium-browser` |
| Node available? | `node --version` (18 or later) |
| Pandoc already used by the repo? | `pandoc --version`, and look for a pandoc config in the repo |

### Default: Node + headless Chrome

Use this unless the repo already has a working docs build. Chromium shapes Bangla conjuncts correctly, renders Mermaid the same way GitHub does, and is already on most machines.

1. Copy [build-docs-pdf.mjs](build-docs-pdf.mjs) to `scripts/build-docs-pdf.mjs` in the target repo.
2. Copy [pdf.config.example.json](pdf.config.example.json) to `docs/pdf.config.json` and fill in the bundles from the approved plan.
3. With the user's approval, install the build dependencies:

   ```bash
   npm i -D marked mermaid yaml puppeteer-core
   ```

   `puppeteer-core` uses the Chrome or Edge already on the machine; set `CHROME_PATH` if the script can't find it. If no browser is installed (CI, for example), install `puppeteer` instead, which downloads its own Chromium.
4. Add a script to `package.json`: `"docs:pdf": "node scripts/build-docs-pdf.mjs"`.
5. Add the output folder (`dist/docs/`) to `.gitignore`, unless the user chose to commit PDFs.
6. Run `npm run docs:pdf`.

For a repo that isn't a Node project, keep the script and its dependencies in a small `docs/pdf/` folder with its own `package.json`, so the app's dependencies don't change.

### Alternative: Pandoc

If the repo already builds docs with Pandoc, keep it. Render HTML with Pandoc, then print the HTML with headless Chrome (`chrome --headless --print-to-pdf=out.pdf in.html`). Avoid `pdflatex`: it can't shape Bangla. If LaTeX is required, use `lualatex` with a Bangla font set to `Renderer=HarfBuzz`. Render Mermaid first with `mermaid-cli` (`mmdc`).

### Keeping PDFs current

- Add the update-matrix line: "Docs included in a PDF changed → rebuild the PDF before the next release or handover."
- If releases are built in CI, add `npm run docs:pdf` to the release job and attach the PDFs to the release.
- If PDFs are committed, `docs-audit` flags any PDF older than the Markdown it was built from.

## Check every PDF before handing it over

Open each PDF and go through it page by page. For Bangla, compare a few conjuncts (ক্ষ, ন্ত, স্ত্র, ঙ্গ) with the same words in a browser: broken shaping shows as separated letters with a visible hasant (্).

- [ ] The cover has the right project, title, version, date and organisation
- [ ] The footer shows version, build date, source commit and page numbers on every page
- [ ] Every Mermaid diagram is drawn, not shown as code, and fits on the page
- [ ] Bangla text is shaped correctly and isn't in italics
- [ ] Code blocks and tables wrap; nothing is cut off at the right margin
- [ ] Links inside the PDF go to the right section; no link points to a file the reader doesn't have
- [ ] No secrets, internal hostnames or personal data (search the PDF text for `password`, `secret`, `token`, `@`, `localhost`)
- [ ] Draft documents are marked as drafts; the "Open items" appendix lists every `to confirm`
- [ ] The confidentiality line is present if the user asked for one

Report each PDF's path and page count, and the command to rebuild it.
