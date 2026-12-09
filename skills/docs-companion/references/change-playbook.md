# Change playbook

What to update for each kind of change, in the same PR. Examples use a leave-management app.

## New feature

1. Story with Given/When/Then acceptance criteria, each citing a rule ID:
   `AC-2 · Insufficient balance: Given my balance is 2 days, when I request 3, then the request isn't submitted and I see "Annual leave: 2 days left". (BR-LV-01)`
2. New rules go in the rules file with the next free ID and a source. New terms go in the glossary.
3. Feature doc: create `docs/features/<module>.md` if it's a new major module, or update "What it does", "Where things are" and "Code map".
4. User guide: add the task ("How to cancel a request") if users will see it.
5. CHANGELOG `[Unreleased] → Added`.

## API change

1. Update `openapi.yaml` before or with the code. Errors cite the rule they enforce.
2. If the change breaks clients (removed field, renamed path, new required field), say so in the PR and the CHANGELOG under `Changed` or `Removed`, and consider a new API version.
3. Validate the spec if tooling exists (`npx @redocly/cli lint openapi.yaml`).

## Database change

1. Migration in the PR, written for Expand → Migrate → Contract. Never drop or rename a column in the same release that stops using it.
2. ERD (Mermaid) updated.
3. Feature doc "Careful" section updated with anything the schema can't say: units, allowed transitions, derived columns.
4. PR "Deploy notes": the order (migrate before deploy?) and the rollback path.

## Business rule change

1. Edit the rule in the rules file, the one place it's written out. If the meaning changes, retire the old ID ("Retired 2026-12-08, replaced by BR-LV-07") and add a new one; never reuse an ID.
2. Search for the old ID in code, tests, stories and docs (`grep -rn "BR-LV-03"`) and update each.
3. Update or add the tests that cite it.
4. Record the source and approver of the change. If unknown, ask through `docs-interview`.

A rule that's configurable (a cutoff time in `ORDER_CUTOFF`, a limit in an env var) is still a business rule. The rules file names the setting in "Enforced in", `.env.example` cites the rule ID next to the variable, and changing the value needs the rule's owner, like changing the rule.

## New command, script or setup step

The first `npm test`, a new `npm run` script, a changed port, a new service to start locally: update the README's run section and the Commands section of `AGENTS.md` in the same PR, and the deployment guide if it exists. Run each command before writing it down. Show the user the `AGENTS.md` change before making it, since every future agent session reads that file.

## Role or permission change

1. Permission matrix updated: every action × every role, Yes/No.
2. Tests for each changed cell.
3. If the team disagreed about a cell, write an ADR.

## Big technical decision

ADR with context, at least two real options with pros and cons, the decision and the consequences. Status `Proposed` while in review, `Accepted` when merged. If it replaces an older decision, set the old ADR's status to "Superseded by ADR-00X".

## New environment variable

1. `.env.example`: name, purpose, required or optional, fake example value.
2. Deployment guide: where the real value lives (secret manager, CI secret name).
3. PR "Deploy notes": "Set `X` in <environment> before deploying."

## Bug fix

1. Bug report (in the tracker or the PR): steps, expected, actual, root cause.
2. Regression test that cites the bug ID.
3. If the root cause is a design weakness, an ADR that cites the bug ID.
4. CHANGELOG `Fixed`, citing bug and ADR IDs.

Example chain: `BUG-042 → ADR-004 (approvals are idempotent) → TC-007 (double-approve test) → CHANGELOG Fixed`.

## Release

1. CHANGELOG: `[Unreleased]` becomes `[x.y.z] - YYYY-MM-DD`.
2. Release notes in plain language for users.
3. Deployment guide re-read: does every command still work, are new env vars and migrations covered?
4. `docs-audit` over the docs touched since the last release.

## Production incident

1. Postmortem within a few days while memory is fresh. Actions each have an owner and a date.
2. Runbook for the symptom, or an update to the existing one.
3. Tech debt entry and/or ADR for the structural fix.

## Small changes that need no doc update

Refactors with no behaviour change, test-only changes, dependency patch bumps (unless they fix a security issue: CHANGELOG `Security`), typo fixes. Say "Docs: N/A, refactor only" in the PR so the reviewer sees it was considered.
