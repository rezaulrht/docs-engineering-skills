---
name: docs-voice
description: Use when writing or editing English documentation, or when someone says "this sounds like AI", "make it read naturally", "tighten this doc" or "polish the README". Rewrites for a careful human tone, with the answer first, specific wording, and none of the common AI-writing patterns.
---

# Docs voice

Readers skip documentation that is hard to read, and they stop trusting documentation that sounds generated. This skill makes English docs read like a careful engineer wrote them for a colleague: the answer up front, real names and numbers, and none of the filler that marks text as machine-made.

Run it on every English document before it counts as done. It changes wording, never facts: IDs, commands, numbers, links and code stay exactly as they are.

## Rules

### 1. Answer first

The first sentence of a page says what it covers and the main point. The first sentence of a section answers the section's question. Background comes after, if at all.

> Before: In order to understand how approvals work, it is first necessary to consider the role of the reporting manager within the organisation.
>
> After: The employee's reporting manager approves leave requests. If that manager is inactive, the request goes to their own manager (BR-LV-05).

### 2. Be specific

Numbers, names and real commands instead of adjectives and categories.

| Vague | Specific |
|---|---|
| shortly | within one minute |
| the relevant person | the reporting manager |
| run the migrations | `npx prisma migrate deploy` |
| significantly faster | p95 down from 900 ms to 300 ms |
| various configuration options | `DATABASE_URL`, `REDIS_URL`, `JWT_SECRET` |

If you don't know the number or the name, ask or mark it `to confirm`. Never invent one to sound specific.

### 3. One reader, one job per page

Decide who reads the page and which of the four jobs it does: tutorial (learn by doing), how-to (steps for one task), explanation (why), reference (facts to look up). Move material for a different job to its own page and link to it.

- **Reference** pages are neutral and plain: tables, exact values, no encouragement.
- **Tutorials and how-tos** are friendly and direct: second person, imperative verbs ("Run…", "Open…"), a check after each step.
- **Explanations** give the reasoning and the alternatives, in full sentences.

### 4. Remove the AI patterns

Cut or rewrite every instance of these:

| Pattern | Example | Fix |
|---|---|---|
| "Not X but Y" contrast that sets up a claim nobody made | "This isn't just a README, it's your team's front door." | State Y plainly, or delete. |
| One-line closer that restates the paragraph | "In short, idempotency keeps balances safe." | Delete. |
| Forced lists of three | "fast, reliable, and scalable" | Keep only the items that are true and matter. |
| Dashes as all-purpose connectors | "The queue — which shares Redis — can fill up — so watch it." | Use a full stop, a comma, parentheses or a colon. A dash is fine for a genuine aside, rarely. |
| Inflated words | crucial, pivotal, robust, seamless, delve, leverage, utilize, comprehensive, cutting-edge, streamline, empower, unlock, harness, ensure (as filler), landscape, realm, journey | Plain words: important (or nothing), central, reliable, smooth, look at, use. Usually the sentence is better without the word at all. |
| Bold label on every list item | "**Speed:** It is fast." | Plain bullets. Bold only where a reader scanning needs an anchor, and not on every item. |
| Title Case headings | "Setting Up Your Local Environment" | Sentence case: "Set up your local environment". |
| Chat leftovers | "I hope this helps!", "Let me know if…", "Great question", "Certainly!", "Here's a…" | Delete. |
| Signposting | "It's worth noting that", "It's important to remember", "Let's dive in", "In this section we will" | Delete and say the thing. |
| Hedge stacks | "This may potentially help in some cases" | Say what is true, with the condition: "This helps when the queue is above 100 jobs." |
| Rhetorical questions as headings or openers | "Why does this matter?" | A statement heading: "Why balance is reserved at submission". |
| Emoji as bullets or decoration | "🚀 Getting started" | Remove, unless the project's existing docs use them consistently. |
| Synonym cycling | approver, supervisor, line manager on one page | Use the glossary term every time. |

The longer list with before/after pairs is in [references/patterns.md](references/patterns.md).

### 5. Plain sentences

- Active voice: "The worker sends the email", not "The email is sent by the worker", unless the actor doesn't matter.
- One idea per sentence. Split sentences over about 25 words.
- Short paragraphs: three or four sentences at most in reference and how-to pages.
- Contractions are fine in tutorials and READMEs ("don't", "it's"). Keep reference pages consistent either way.
- Use the glossary's terms, and the code names in backticks.

### 6. Formatting serves scanning

- Headings in sentence case, and phrased as what the reader will do or find ("Roll back a release").
- Numbered lists for steps in order; bullets for unordered items; tables for anything with two or more attributes per item.
- Code, commands, file names, env vars and IDs in backticks or code blocks.
- No horizontal rules between every section; no heading for a section with one sentence in it.

## How to run it

1. Read the whole document once, noting the reader and the job.
2. Rewrite the opening so the answer comes first.
3. Go through the pattern table, top to bottom, and fix every hit.
4. Replace vague words with numbers, names and commands from the code. Where you don't know, mark `to confirm`.
5. Check nothing factual changed: diff the IDs, commands, numbers and links against the original.
6. If the user asked for a review only, list the changes you would make instead of making them.

If a separately installed `humanizer` skill is available, you may run it afterwards as an extra pass. This skill doesn't depend on it.

## Reference files

- [references/patterns.md](references/patterns.md): before/after pairs for each pattern, and a word list
