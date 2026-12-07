# Patterns: before and after

## "Not X but Y"

Before: Documentation isn't about writing more. It's about writing what matters.
After: Write down the reasons behind the code: who decided, and what was ruled out.

Before: This isn't a simple CRUD endpoint; it enforces three business rules.
After: The endpoint enforces three business rules: BR-LV-01, BR-LV-02 and BR-LV-04.

The contrast is fine when someone really did claim X: "The README says approvals are synchronous. They aren't: the email is queued."

## Closing one-liners

Before: …and the worker retries three times before giving up. In short, the queue makes notifications resilient.
After: …and the worker retries three times before giving up.

Before: Following these steps ensures a smooth and reliable deployment every time.
After: (delete)

## Forced threes

Before: The API is fast, secure, and easy to use.
After: 95% of requests respond within 500 ms. All endpoints require a bearer token.

Before: Plan, build, and ship with confidence.
After: (delete; it says nothing)

## Dashes

Before: The approve endpoint — which used to deduct twice — is now idempotent — see ADR-004.
After: The approve endpoint is now idempotent (ADR-004). It used to deduct the balance twice on a double click.

## Inflated words

| Word | Replace with |
|---|---|
| crucial, pivotal, vital, essential | important, or nothing |
| robust | reliable, or say what it survives ("retries 3 times") |
| seamless, seamlessly | smooth, or nothing |
| delve into | look at, read |
| leverage, utilize | use |
| comprehensive | complete, or list what it covers |
| streamline | simplify, speed up (with a number) |
| empower, enable | let, allow |
| unlock, harness | use, get |
| ensure (as filler) | make sure, or rewrite as a check |
| facilitate | help, allow |
| myriad, plethora | many, or the number |
| cutting-edge, state-of-the-art | the actual version or technique |
| ecosystem, landscape, realm | the actual set of tools or services |
| in order to | to |
| at this point in time | now |
| a number of | several, or the number |

## Bold labels on every bullet

Before:
- **Install:** Run `npm ci` to install dependencies.
- **Configure:** Copy `.env.example` to `.env`.
- **Run:** Start the server with `npm run dev`.

After:
1. `npm ci`
2. `cp .env.example .env`
3. `npm run dev`, then open http://localhost:3000

## Title Case headings

| Before | After |
|---|---|
| Getting Started With The Leave API | Get started with the leave API |
| Frequently Asked Questions | Common questions |
| Architecture Overview | Architecture overview |

Proper nouns keep their capitals: "Deploy to Fly.io", "Configure Redis".

## Chat leftovers and signposting

Delete on sight:

- "I hope this helps!" / "Happy coding!"
- "Let me know if you have any questions."
- "Great question!" / "Certainly!" / "Absolutely!"
- "Here's a comprehensive overview of…"
- "It's worth noting that…" / "It's important to remember that…"
- "Let's dive in." / "Without further ado"
- "In this section, we will explore…"
- "As mentioned above," (link to it, or don't mention it)

## Hedging

Before: This might potentially cause some issues in certain situations.
After: This fails when two managers approve within 300 ms (BUG-042).

Before: You may want to consider possibly running the migration first.
After: Run the migration before deploying the API.

## Vague versus specific

Before: The system sends notifications shortly after a request is made.
After: The approver gets an email within one minute of submission.

Before: Make sure to configure the necessary environment variables.
After: Set `DATABASE_URL`, `REDIS_URL` and `JWT_SECRET`. See `.env.example` for examples.

## Passive voice

Before: The balance is reserved when the request is submitted, and it is released if the request is rejected.
After: Submitting a request reserves the days. Rejecting or cancelling it releases them (BR-LV-04).

## Tutorial vs reference tone

Tutorial: "Run `npm run dev` and open http://localhost:3000. You should see the login page. If you see a database error, check that Postgres is running: `docker compose ps`."

Reference: "`PORT`: HTTP port. Optional. Default `3000`."
