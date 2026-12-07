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

| Engine | Dump | Restore |
|---|---|---|
| PostgreSQL | `pg_dump -Fc -d "$DATABASE_URL" -f app-YYYY-MM-DD.dump` | `pg_restore -d "$DATABASE_URL" --clean --no-owner app-YYYY-MM-DD.dump` |
| MySQL / MariaDB | `mysqldump --single-transaction --routines -u USER -p DB > app-YYYY-MM-DD.sql` | `mysql -u USER -p DB < app-YYYY-MM-DD.sql` |
| SQLite | `sqlite3 app.db ".backup app-YYYY-MM-DD.db"` | copy the file back |
| MongoDB | `mongodump --uri "$MONGO_URL" --archive=app-YYYY-MM-DD.archive` | `mongorestore --uri "$MONGO_URL" --archive=app-YYYY-MM-DD.archive` |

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

## Known limitations and debt

```bash
git grep -n -E 'TODO|FIXME|HACK|XXX' -- ':!*.lock' | head -50
git grep -n -E '\.skip\(|xit\(|@pytest.mark.skip' | head -20
```

Turn these into a short list in plain words. Don't paste raw grep output into the capsule.
