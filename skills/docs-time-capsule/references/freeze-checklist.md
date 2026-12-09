# Freeze checklist

Commands to collect the facts a time capsule needs. Use the ones that match the stack; record exact output, not a summary.

## Versions

```bash
node --version; npm --version            # running toolchain
cat .nvmrc .node-version 2>/dev/null     # pinned runtime
npm ls --depth=0                         # direct dependencies, exact installed versions
python --version; pip freeze             # Python
grep -h '^FROM' $(git ls-files '*Dockerfile*')   # container base images
psql --version; mysql --version          # database client
```

For the database server version, ask the running instance (`SELECT version();`) or read it from `docker-compose.yml` or the hosting config.

Record the lockfile name and its last commit date: the lockfile, not `package.json`, is what reproduces the install.

No lockfile? `npm ls` then shows what installs *today*, not what ran in production, and `npm ci` fails outright. Generate one and commit it as part of the freeze:

```bash
npm install --package-lock-only --ignore-scripts   # writes package-lock.json from today's resolution
```

In the capsule, label the versions "resolved at the freeze on YYYY-MM-DD", and add an open question: "What versions ran in production?"

## Security advisories

```bash
npm audit --omit=dev          # needs the lockfile
pip-audit                     # Python
bundle audit check --update   # Ruby
```

List each advisory's package, severity and the first fixed version in the risks table. Don't fix them during a freeze unless the user asks; record them.

## Commands that must work

Try each, in a clean checkout if possible, and record the date it worked:

```bash
# e.g. Node + Prisma
npm ci
npx prisma migrate deploy      # on an empty database
npm test
npm run build && npm start
```

If a command fails now, write that down in the capsule: it's the first thing the future reader needs to know.

## Database dump and restore

A dump only reads. A restore overwrites: `--clean` drops every table first. So restores always go into a separate, named scratch database, never into whatever `$DATABASE_URL` happens to point at, because in a deploy shell that's production.

| Engine | Dump (read-only) | Restore into a scratch database |
|---|---|---|
| PostgreSQL | `pg_dump -Fc -d "$DATABASE_URL" -f app-YYYY-MM-DD.dump` | `createdb app_restore_check && pg_restore -d app_restore_check --no-owner app-YYYY-MM-DD.dump` |
| MySQL / MariaDB | `mysqldump --single-transaction --routines -u USER -p DB > app-YYYY-MM-DD.sql` | `mysql -u USER -p -e "CREATE DATABASE app_restore_check" && mysql -u USER -p app_restore_check < app-YYYY-MM-DD.sql` |
| SQLite | `sqlite3 app.db ".backup app-YYYY-MM-DD.db"` | `cp app-YYYY-MM-DD.db app_restore_check.db` (never over `app.db`) |
| MongoDB | `mongodump --uri "$MONGO_URL" --archive=app-YYYY-MM-DD.archive` | `mongorestore --uri "mongodb://localhost:27017" --nsFrom 'app.*' --nsTo 'app_restore_check.*' --archive=app-YYYY-MM-DD.archive` |

Before running any restore, show the user the full command and its target, and run it only after they approve. Never write a restore command into the capsule that targets `$DATABASE_URL` or the production database: a future reader will copy it as is.

Record where the dump is stored and whether it contains personal data (it usually does: say who may access it).

## Last known good deploy

```bash
git tag --sort=-creatordate | head -5
git log -1 --format='%H %cs %s' <tag-or-branch>
```

Also read the deploy workflow (`.github/workflows/*deploy*`) and the hosting config for the service name, region and URL. If the user can see the hosting dashboard, ask them to confirm which commit is running.

## External services

Build the list from env var names (`STRIPE_*`, `SENDGRID_*`, `TWILIO_*`, `AWS_*`, `SMTP_*`, `S3_*`) and SDK packages. For each one, the capsule needs: provider, account or project name, who holds it, where its secret is stored, and whether it expires or deletes inactive projects.

## Dated risks

- **Runtime, database and framework end of life:** look up each on endoflife.date and record the date.
- **TLS certificate expiry**, if you know the host:

  ```bash
  echo | openssl s_client -servername HOST -connect HOST:443 2>/dev/null | openssl x509 -noout -enddate
  ```

- **Domain renewal:** ask the user, or check the registrar; WHOIS often hides it.
- **API keys and tokens with expiry:** personal access tokens, OAuth app secrets, cloud keys with rotation policies.
- **Free tiers and inactivity rules:** some hosts pause or delete free databases and projects after weeks of inactivity. Record the rule and the date it will trigger.
- **Backup retention:** managed databases often keep automatic backups only for days after the database is deleted. If the freeze ends with deleting infrastructure, a dump stored elsewhere is the only copy.
- **No endoflife.date page?** Check the project's own support or release policy (its docs, GitHub releases, npm dist-tags). If there's no stated policy, write `to confirm` rather than a guessed date.

## Known limitations and debt

```bash
git grep -n -E 'TODO|FIXME|HACK|XXX' -- ':!*.lock' | head -50
git grep -n -E '\.skip\(|xit\(|@pytest.mark.skip' | head -20
```

Turn these into a short list in plain words. Don't paste raw grep output into the capsule.
