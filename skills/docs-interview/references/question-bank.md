# Question bank

For each question: where to look before asking, and the recommended answer to offer if the repository doesn't settle it. Adapt the wording; never send these as a list.

## Start

| Question | Look first | Recommended answer |
|---|---|---|
| Who reads these docs first? | README tone, `CONTRIBUTING.md`, whether there is a client-facing wiki link | "The dev team and the next new hire." |
| Which language? | Existing docs, UI strings, commit messages | "English, and Bangla for anything client-facing if the client reads Bangla." Offer Bangla explicitly. |
| Markdown, PDF, or both? | The audience answer; any existing PDFs or a `docs/pdf` folder | Dev team, new hires or agents: "Markdown in the repo." Client, auditors, management or a handover: "Both: Markdown as the source, PDFs built from it." Explain that a PDF is always built from Markdown, never written by hand. |
| *If Markdown:* where should docs live? | An existing `docs/` folder, wiki links in the README | "In the repo under `docs/`, so they change in the same PR as the code. Business writing the client edits can stay in the wiki." |
| *If Markdown, Medium or Large app:* publish a docs site? | `mkdocs.yml`, `docusaurus.config.*` | "Not yet; add one when people need search." |
| *If PDF or both:* which PDFs, cover details, paper size, where the files go, confidentiality line, Bangla font | `package.json` name and version, logo files, `.gitignore`, release workflow | See the PDF questions in `docs-engineering`'s `references/pdf-output.md`. Ask them one at a time like the rest. |
| Who owns each kind of document? | `CODEOWNERS`, top committers per folder | "You for now, with <top committer> for <module>." Owners must be confirmed, never assumed. |
| Size tier: do the numbers look right? | The measured signals | The tier the signals point at. |

Stage-specific:

| Life stage | Question | Recommended answer |
|---|---|---|
| New | What business problem does this solve, and how will you measure success? | Offer a draft goal from the user's own description, with a number to fill in. |
| New | What is definitely not in the first release? | Three things the user has mentioned or that apps like this usually grow into. |
| Running | Which area hurts most today: onboarding, releases, incidents or one confusing module? | The module with the most churn and no docs (from git history). |
| Dormant | Are we freezing it now, or reviving it? | Freeze if the last commit is old and the user hasn't mentioned new work. |
| Dormant | Who is likely to open this next, and when? | "A developer who has never seen it, in a year or more." |

## Business rules

| Question | Look first | Recommended answer |
|---|---|---|
| Where did BR-XX-NN come from? | Code comments, commit messages, linked tickets, PR descriptions | The source the comment or commit cites. Otherwise: "Not sure; mark it to confirm." |
| Who approved it? | Same | Never recommend a name you haven't seen in writing. Recommend `to confirm`. |
| Does "<term>" mean the same to the business as in the code? | How the code computes it | State what the code does ("`days` counts calendar days") and ask whether that matches the policy. |
| Can status ever go backwards? | Transition code, enum, tests | What the code allows today. |

## ADR backfill

| Question | Look first | Recommended answer |
|---|---|---|
| Why did the team choose X? | The commit that introduced X, its PR, issue links, any README note | The reason the commit or PR gives, quoted. |
| What else was considered? | PR discussion, removed dependencies, branches | "Not recorded; I'll write 'alternatives not recorded'." |
| Who decided, and roughly when? | Commit author and date | The author and date of the introducing commit, marked as such. |
| Is this decision still in force? | Whether the code still uses X | What the code shows. |

## Release and run

| Question | Look first | Recommended answer |
|---|---|---|
| Who decides to roll back? | `CODEOWNERS`, deploy workflow approvers | "The person deploying, after telling the tech lead." |
| Where do production secrets live? | Deploy config, CI secrets references (`secrets.X`), cloud config files | The secret store the CI config references, by name. |
| Whom does on-call escalate to? | Nothing in code usually | Ask; never guess. |
| Is there a health check URL? | Routes named `health`, `status`, `ping` | The route you found. |

## Freeze

| Question | Look first | Recommended answer |
|---|---|---|
| Where is the latest database backup? | Backup scripts, CI jobs, cloud config | "Take a fresh dump now and store it at <place the user names>." |
| Which accounts does the app depend on, and who holds them? | Env var names, SDKs in dependencies (Stripe, SendGrid, Twilio, AWS) | A list built from the dependencies; ask only who holds each account. |
| When do the domain and TLS certificate renew? | DNS config, cert tooling (`certbot`, managed certs) | Check the live certificate's expiry if a URL is known; ask for the domain renewal date. |
| Who is the likely future reader? | Nothing in code | "A developer who has never seen it." |
