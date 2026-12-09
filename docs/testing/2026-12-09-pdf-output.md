---
owner: rezaulrht
status: active
last_reviewed: 2026-12-09
---

# Test run: PDF output, 2026-12-09

The new PDF path in `docs-engineering`, tested by building two PDFs from `examples/leave-app-documented` with `references/build-docs-pdf.mjs` and the example config. Machine: Windows 11, Node 26, Chrome installed, no Pandoc or LaTeX. Packages: marked 18.4.1, mermaid 12.4.1, yaml 2.9.1, puppeteer-core 26.0.0 (installed in a scratch copy, not in the repo).

## Output

| PDF | Pages | Contents |
|---|---|---|
| leave-app-developer-handbook.pdf | 18 | Cover, contents, 9 docs (README, architecture, data, glossary, rules, 2 ADRs, API reference from `openapi.yaml`, deployment), open items |
| leave-app-architecture-bn.pdf | 5 | Cover and contents in Bangla, the Bangla architecture page, the English data page |

## Checked page by page

| Check | Result |
|---|---|
| Cover: project, title, version, date, organisation | Pass |
| Footer on every page: title, version, date, commit, page x / y | Pass |
| Mermaid: container flowchart, ERD, state diagram all drawn | Pass |
| Bangla shaping (আর্কিটেকচার, সিদ্ধান্ত, মঞ্জুর) | Pass, rendered with Nirmala UI |
| Links to docs in the PDF jump to the section; others show the file name | Pass after fix 2 |
| OpenAPI as an endpoint table, not YAML | Pass |
| Draft label on draft docs | Pass |
| Code copied from the PDF matches the source | Pass after fix 1 |

## Problems found, and the fixes

| # | Problem | Fix |
|---|---|---|
| 1 | The monospace font's ligatures printed `--omit` as `–omit` and spaced `//` oddly, so commands copied from the PDF would fail | Ligatures off for `pre` and `code` |
| 2 | Links whose text was already the path printed it twice: ".env.example (.env.example)" | Path suffix only added when the link text doesn't already show it |
| 3 | Table cells broke anywhere: "Statu/s", "BR-/LV-/01", "Appr/oved" | `overflow-wrap: break-word`; IDs kept on one line; paths in code break only after `/` |
| 4 | Open items appendix dumped raw Markdown table rows, cut mid-word | Parsed with the Markdown lexer: table rows grouped by ID and the unconfirmed columns; prose as whole sentences |
| 5 | Cover read "Built from commit not in git" outside a git checkout | "Not built from a git checkout" |
| 6 | The Bangla bundle set `lang="bn"` on the whole page, which turned off italics in the English page inside it | Each document gets its own `lang` (from metadata, or detected from the script), and the CSS uses `:lang(bn)` |
| 7 | Cover and appendix labels were English in the Bangla PDF | Per-bundle `labels` in the config, with a Bangla example |

## Not tested

- macOS and Linux browser paths, and `puppeteer` (bundled Chromium) instead of `puppeteer-core`.
- The Pandoc alternative.
- A logo on the cover, and the confidentiality line.
- The interview branch itself (the format question and follow-ups) with a real user; the questions were reviewed against the method but not run.
