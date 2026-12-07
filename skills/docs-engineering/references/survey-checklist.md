# Survey checklist

Use your file and search tools where they exist; the shell commands below are for the facts those tools can't give you. Commands are POSIX shell; on Windows PowerShell, run the `git` commands as they are and replace `wc -l` with `Measure-Object -Line`.

## 1. Structure and stack

| Look for | Tells you |
|---|---|
| `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `nx.json` | Node/TS, monorepo layout, scripts (`dev`, `build`, `test`, `start`) |
| `requirements.txt`, `pyproject.toml`, `Pipfile` | Python, framework (Django, FastAPI, Flask) |
| `go.mod`, `Cargo.toml`, `pom.xml`, `build.gradle`, `Gemfile`, `composer.json`, `*.csproj` | Other stacks |
| `Dockerfile`, `docker-compose.yml` | Deployables, local dependencies (database, cache, queue) |
| Top-level folders under `src/`, `app/`, `packages/`, `services/`, `apps/` | Modules and services |

Record the runtime version where it is pinned: `.nvmrc`, `.node-version`, `engines` in `package.json`, `.python-version`, `.tool-versions`, `FROM` lines in Dockerfiles.

## 2. Data

- Schema: `prisma/schema.prisma`, `schema.sql`, `models.py`, `*.entity.ts`, `db/schema.rb`, Drizzle or TypeORM schema files.
- Migrations: `prisma/migrations/`, `migrations/`, `alembic/`, `db/migrate/`. A schema with no committed migrations is worth flagging: nobody can say how production's schema was created or how to change it safely.
- Enums and status fields: they usually hide a state machine and a few business rules.

## 3. Behaviour

- Routes and handlers: Express `router.get/post/...`, Next.js `app/**/route.ts` and `pages/api/`, FastAPI decorators, Django `urls.py`, Rails `routes.rb`.
- Auth and permission checks: middleware, guards, `role ===` comparisons, policy files.
- Validation: schema validators (zod, joi, class-validator, pydantic), `if (...) throw` guards in services.
- Jobs, queues, cron: `node-cron`, BullMQ, Celery, `schedule` in CI.

## 4. Configuration

- Every environment variable the app reads. Code is only one place; check all of these:
  - code: `process.env.`, `import.meta.env.`, `Deno.env.get(`, `os.environ`, `os.getenv`, `ENV[`, `System.getenv(`;
  - config read by tools: `env("X")` in `prisma/schema.prisma` (usually `DATABASE_URL`), `${X}` in `docker-compose.yml`, `config/*.yml`, `settings.py`, `next.config.*`;
  - env schemas: `envalid`, `zod`/`@t3-oss/env`, `pydantic-settings` classes.
- Compare against `.env.example` (or `.env.sample`). List names only; never copy values from a real `.env`.

## 5. CI and deploy

- `.github/workflows/`, `.gitlab-ci.yml`, `azure-pipelines.yml`, `Jenkinsfile`.
- Deploy targets: `vercel.json`, `netlify.toml`, `fly.toml`, `render.yaml`, `Procfile`, `serverless.yml`, `app.yaml`, Kubernetes or Helm manifests, Terraform.

## 6. Git history

```bash
git rev-parse --is-inside-work-tree           # is this a git repo at all?
git rev-list --count HEAD                      # total commits
git log --reverse --format=%cs | head -1       # first commit date
git log -1 --format=%cs                        # last commit date
git shortlog -sne --since="12 months ago" HEAD # contributors, last 12 months
git shortlog -sne HEAD                         # contributors, all time
git log --since="6 months ago" --format=%s | head -50   # what recent work looks like
```

Merge duplicate contributors (same person, two emails) and drop bots (`dependabot`, `renovate`, `github-actions`). When judging "dormant", ignore commits that only bump dependencies.

## 7. Existing documentation

```bash
git ls-files '*.md' '*.mdx' '*.rst' '*.adoc'
git log -1 --format=%cs -- <file>     # last change to one doc
```

Also look for: `docs/`, `openapi.yaml|json`, `swagger.*`, `docs/adr/` or `adr/`, `.github/pull_request_template.md`, `CHANGELOG.md`, `AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md`, `.cursor/rules/`, `llms.txt`, links to a wiki (Notion, Confluence) in the README.

### Staleness evidence

A document is probably stale when any of these hold. Report the evidence, not just the verdict.

- It names a file, folder, command, script, route or env var that no longer exists.
- Its setup commands don't match the lockfile (`yarn` in the README, `package-lock.json` in the repo).
- The code it describes has many commits since the doc last changed:
  `git log --oneline --since=<doc's last date> -- <code path> | wc -l`
- Its `last_reviewed` date is more than six months old.

## 8. Signals for later skills

Note these while you are surveying, so nobody has to look again:

- business-rule candidates: validation, enums, status transitions, permission checks (for `docs-catchup`);
- the three to five biggest past decisions visible in history: database choice, framework switch, auth scheme, a large refactor (for ADR backfill);
- dependency versions close to end of life, certificates, domains (for `docs-time-capsule`).
