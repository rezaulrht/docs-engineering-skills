# Checks: commands and patterns

Use your search tools where available; these commands are for a POSIX shell. Adapt the patterns to the stack.

## Routes vs OpenAPI

Find routes:

```bash
# Express
git grep -n -E "(router|app)\.(get|post|put|patch|delete)\(" -- 'src/**/*.js' 'src/**/*.ts'
# Next.js App Router: each route.ts exports GET/POST/…
git ls-files 'app/**/route.ts' 'app/**/route.js' 'src/app/**/route.ts'
# FastAPI / Flask
git grep -n -E "@(app|router)\.(get|post|put|patch|delete)\(" -- '*.py'
```

Remember mount prefixes: `app.use('/api/v1/leaves', leavesRouter)` makes `router.post('/')` into `POST /api/v1/leaves`. Express `:id` becomes OpenAPI `{id}`.

Find spec paths:

```bash
grep -n -E "^  /" openapi.yaml           # path keys (2-space indent under paths:)
npx @redocly/cli lint openapi.yaml       # validity, if tooling is available
```

Compare method + path pairs in both directions. Then, for matched pairs, compare status codes returned in the handler (`res.status(409)`) with the spec's `responses`, and auth middleware with `security`.

## Env vars vs .env.example

```bash
git grep -h -o -E "process\.env\.[A-Z0-9_]+" | sort -u          # Node
git grep -h -o -E "process\.env\[['\"][A-Z0-9_]+['\"]\]" | sort -u
git grep -h -o -E "os\.(environ\.get|getenv)\(['\"][A-Z0-9_]+" | sort -u   # Python
grep -h -o -E 'env\("[A-Z0-9_]+"\)' prisma/schema.prisma 2>/dev/null | sort -u   # Prisma reads DATABASE_URL here
grep -o -E "^[A-Z0-9_]+" .env.example | sort -u
```

Variables read by tools rather than by code are easy to miss, and missing them produces a false "listed but never read" finding. Besides code, check `env("X")` in `prisma/schema.prisma`, `${X}` in `docker-compose.yml` and config files, and env schemas (`envalid`, `@t3-oss/env`, `pydantic-settings`). Also check `env:` blocks in CI and deploy config, and Docker Compose `environment:`.

`.env.example` should hold only fake values, but check that without printing them. This lists the *names* of variables whose values look real (known key prefixes, long random strings, URLs with a password):

```bash
grep -E '=(sk_live_|AKIA|ghp_|xox[baprs]-|-----BEGIN|[A-Za-z0-9+/_-]{32,}|[a-z]+://[^:/ ]+:[^@ ]+@)' .env.example | cut -d= -f1
```

Report each name found as High and recommend rotating that credential. A placeholder like `postgresql://user:pass@localhost` also matches the URL pattern; it's fine if the user confirms it's fake.

## Schema vs ERD

```bash
grep -n -E "^(model|enum) " prisma/schema.prisma     # Prisma
grep -n -E "erDiagram|^\s+[A-Z_]+ \{" docs/**/*.md    # entities in Mermaid ERDs
```

Compare entity names, enum values and relations. Field-level drift matters only for fields the doc explains (units, meanings, transitions); don't flag a missing `createdAt`.

## Rule IDs

```bash
git grep -h -o -E "BR-[A-Z]+-[0-9]+" -- src lib app      | sort | uniq -c   # cited in code (adjust folders)
git grep -h -o -E "BR-[A-Z]+-[0-9]+" -- test tests spec  | sort | uniq -c   # cited in tests
git grep -h -o -E "BR-[A-Z]+-[0-9]+" -- '*.md' '*.yaml' ':!docs/rules' | sort | uniq -c   # cited in other docs
git grep -h -o -E "^\| *BR-[A-Z]+-[0-9]+" docs/rules | sort | uniq -c        # defined
```

Count code, tests and docs separately. Citations in `openapi.yaml` or `AGENTS.md` don't show that the code enforces a rule; lumping them together hides a codebase with no rule IDs in it at all.

Findings: cited but not defined; defined but cited nowhere in code (enforcement not traceable) or tests (not tested); defined twice; a rule's sentence copied into another doc instead of cited (search for a distinctive phrase from the rule).

## Metadata and staleness

```bash
for f in $(git ls-files 'docs/**/*.md' '*.md'); do
  owner=$(grep -m1 '^owner:' "$f" | cut -d: -f2-)
  reviewed=$(grep -m1 '^last_reviewed:' "$f" | cut -d: -f2- | tr -d ' ')
  echo "$f|${owner:-MISSING}|${reviewed:-MISSING}|$(git log -1 --format=%cs -- "$f")"
done
```

Skip files whose format belongs to a tool and can't carry a header: `.github/pull_request_template.md`, `CHANGELOG.md`, `AGENTS.md`, `CLAUDE.md`, `llms.txt`, files under `.github/` and `.cursor/`. Check that their owner appears in `CODEOWNERS` or the README instead.

Stale: `last_reviewed` more than six months before today.

Translations: a file with `translation_of:` in its header (or a `.bn.md` twin) is stale when its source changed after it did. Compare `git log -1 --format=%cs` of both.

PDFs: if `docs/pdf.config.json` exists and the PDFs are committed, compare each PDF's last commit with the newest commit among the docs in its bundle:

```bash
git log -1 --format=%cI -- dist/docs/developer-handbook.pdf
git log -1 --format=%cI -- README.md docs/architecture.md docs/data.md   # the bundle's docs
```

If PDFs aren't committed, check that the build script still runs and every file listed in the config exists. Also compare a doc's last change with the last change to the code it describes:

```bash
git log --oneline --since="$(git log -1 --format=%cs -- docs/features/leave.md)" -- src/leave | wc -l
```

## Internal links

For each Markdown link `[text](path)` or `[text](path#anchor)` that is not `http(s)://` or `mailto:`:

- resolve the path relative to the file; it must exist;
- if there's an anchor, the target file must have a heading that slugifies to it (lowercase, spaces → `-`, punctuation removed).

If available, `npx lychee --offline '**/*.md'` checks internal links; drop `--offline` to check external links too (only if the user agrees to network calls).

## Mermaid

If available: `npx -p @mermaid-js/mermaid-cli mmdc -i <file.md> -o /tmp/check.svg` renders every block and fails on syntax errors. Otherwise check the common pitfalls: unquoted labels with parentheses or slashes, `end` as a node ID, missing ` : ` in state transitions.

## Update matrix vs commits

```bash
git log --since="90 days ago" --name-only --format='--%h %cs %s' > /tmp/commits.txt
```

For each commit, classify by the files it touched (routes, `prisma/migrations/`, `process.env` additions in the diff, permission code) and check whether the expected doc file appears in the same commit, or in the same PR if the history uses merge commits (`git log --first-parent` and look at the merge's full diff).

```bash
git show --stat <hash>                         # files in one commit
git log -p -S'process.env.' --since="90 days ago" --format='%h %s' -- src   # commits adding env reads
```

## Secrets in docs

Find secrets without ever reading them. `cut` keeps only the file and line number, so the matching text, which is the secret, never reaches your context or the report:

```bash
git grep -n -I -E "(sk_live_|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|xox[baprs]-|ghp_[A-Za-z0-9]{36})" \
  -- '*.md' '.env.example' '*.yaml' '*.yml' '*.json' | cut -d: -f1,2
```

Any hit is High. Report the file and line only, never the value, and recommend rotating the credential and removing it from git history. Don't open the file to "check" the hit; the pattern match is enough evidence. Never open `.env` or other files that hold real secrets.
