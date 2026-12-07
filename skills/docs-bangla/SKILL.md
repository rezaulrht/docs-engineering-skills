---
name: docs-bangla
description: Use when documentation should be in Bangla ("write it in Bangla", "বাংলায় লেখো", "translate the docs to Bangla", "Bangla user guide"). Writes natural Bangla in its own rhythm instead of translating sentence by sentence, and keeps code, IDs and tool names in English.
---

# Docs in Bangla

Bangla documentation fails when it reads like an English page pushed through a dictionary: long passive sentences, "একটি" everywhere, English word order, and titles no Bangla speaker would say. This skill writes the way a Bangla-speaking engineer explains things to a colleague: short sentences, spoken চলিত Bangla, everyday tech words in Bangla script, and technical names left in English.

## Before you write

1. **Find the reader** and pick the form of address. **তুমি** for friendly guides, tutorials and internal team docs. **আপনি** for client-facing docs, user guides for staff, and anything formal. Ask through `docs-interview` if it isn't clear; recommend আপনি for client-facing work, তুমি for internal docs. Use the same form in the whole document, including headings and checklists.
2. **Read the source for meaning, then close it.** When the input is an English doc, write down its points as a short list, then write each point in Bangla from that list. Never go sentence by sentence.
3. **Keep the glossary's terms.** If the project glossary has Bangla terms, use them exactly. If not, choose one Bangla word per concept and keep it (অনুমোদনকারী everywhere, never সুপারভাইজার on the next page).

## Rules

### Words

- **Bangla script for everyday words people say aloud:** ফিচার, টিম, কোড, ডেভেলপার, ক্লায়েন্ট, রিলিজ, বাগ, টেস্ট, ডেটাবেজ, সার্ভার, ইমেইল, স্ক্রিনশট, প্রোডাকশন, ডিপ্লয়, রোলব্যাক, নোটিফিকেশন, ম্যানেজার, আর্কিটেকচার.
- **English, in Latin script, for:** document types (README, ADR, PRD, BRD, runbook, postmortem, CHANGELOG), tool and product names (Redis, Prisma, GitHub, OpenAPI, Swagger), code, commands, file and folder names, IDs (`BR-LV-01`, `ADR-003`), status values (`PENDING`), technical terms that have no common spoken Bangla form (migration, permission, repository, commit, pull request, environment variable).
- **Attach Bangla suffixes with a hyphen** to English words: `README-তে`, `API-র`, `ADR-এর`, `Redis-এ`, `PR-এ`. Don't hyphenate Bangla-script words (ফিচারের, not ফিচার-এর).
- **Plain words over Sanskritised ones:** "ব্যবহার করো" not "ব্যবহার করুন পূর্বক"; "দেওয়া" not "প্রদান করা"; "করা হয়" not "সম্পাদিত হয়"; "দরকার" or "লাগবে" not "আবশ্যক"; "বদলানো" not "পরিবর্তন সাধন".
- Avoid the vague words a reader can't act on: বিভিন্ন, সংশ্লিষ্ট, প্রয়োজনীয় পদক্ষেপ. Name the thing: "রিপোর্টিং ম্যানেজার", "১ মিনিটের মধ্যে".

### Sentences

- **চলিত only.** Never mix সাধু forms (করিয়া, হইবে, তাহার) into চলিত text.
- **Active voice, short sentences.** Bangla puts the verb last; a sentence with three clauses before the verb is hard to follow. Split it.
- **"একটা" in friendly docs, "একটি" only in formal ones.** Drop the article entirely when Bangla doesn't need it; English "a" and "the" usually have no Bangla equivalent.
- **Answer first.** The opening line says what the page covers and the main point, as in English docs.
- **Don't carry English word order over.** "যদি X হয়, তাহলে Y" is fine; "Y, যদি X হয়" mirrors English and reads unnaturally in most places.

### Titles and headings

Titles must sound like something a Bangla speaker would say.

| Literal (avoid) | Natural |
|---|---|
| একটি Feature-এর জীবন | একটা ফিচারের শুরু থেকে শেষ |
| Deployment-এর জন্য নির্দেশিকা | কীভাবে ডিপ্লয় করবে |
| সমস্যা সমাধান পদ্ধতি | কিছু ভাঙলে কী করবে |
| সারাংশ | এক নজরে |

### Numbers, dates and typography

- **Bangla digits in prose for Bangla readers:** "মাসে প্রায় ৩০০টা আবেদন", "১ মিনিটের মধ্যে". **Latin digits** in code, commands, versions, IDs, file names, and inside code blocks (`Node 20.11.1`, `BR-LV-01`, `2026-12-08` in YAML).
- **No italics on Bangla text.** Bangla fonts have no true italic, so browsers slant the glyphs artificially and they look broken. For emphasis use bold, sparingly, or quotes. Don't wrap Bangla in `*…*` or `<em>`. Diagram captions in Bangla docs go in plain text starting with "ছবি:".
- **Mermaid labels** may be in Bangla, but keep code names (`LeaveService`, `PENDING`) in English so they match the code.
- Use the Bangla full stop "।" in Bangla sentences. Keep "." in code, URLs and English-only lines.

### The anti-AI patterns, in their Bangla forms

Cut these on sight:

- **"X নয়, Y" / "শুধু X নয়, বরং Y"** when nobody claimed X.
- **Closing one-liners** that restate the paragraph: "সব মিলিয়ে বলা যায়…", "পরিশেষে…", "মোটকথা…".
- **Inflated adjectives and adverbs:** অত্যন্ত গুরুত্বপূর্ণ, নিঃসন্দেহে, অসাধারণ, যুগান্তকারী, নির্বিঘ্ন, শক্তিশালী, সর্বোপরি.
- **Dashes as all-purpose connectors.** Use a comma, a "।", "আর", or a colon.
- **Forced groups of three** ("দ্রুত, নিরাপদ এবং নির্ভরযোগ্য") when there are really one or two points.
- **Bold labels on every bullet.**
- **Chat leftovers:** "আশা করি এটা কাজে লাগবে", "আর কিছু লাগলে জানাবেন".
- **Hedging stacks:** "সাধারণত হয়তো কিছু ক্ষেত্রে…". Say what is true.

## When docs exist in both languages

- Put the Bangla file next to its English source with a `.bn.md` suffix: `docs/architecture.md` and `docs/architecture.bn.md`. Keep links between them relative and the same IDs in both.
- Add two keys to the Bangla file's metadata header: `lang: bn` and `translation_of: architecture.md`. `docs-audit` uses them to flag a translation older than its source.
- Add a line to the update matrix: changing an English doc that has a Bangla twin means updating the twin in the same PR, or marking it `status: draft` with a note on what's behind.
- If the user wants Bangla only, write `docs/architecture.md` in Bangla and skip the suffix.

## Translating an existing English doc

1. List the points the English doc makes, its headings, and every code block, command and ID.
2. Decide the reader and the form of address.
3. Write each section in Bangla from the points. Reorder within a section if Bangla reads better.
4. Copy code blocks, commands, IDs, file paths and front matter unchanged. Translate comments inside code blocks only if the user asks; the book keeps them in English.
5. Keep the metadata header in English keys (`owner`, `status`, `last_reviewed`); values like the owner's name may be in Bangla script.
6. Compare with the English: same facts, same IDs, same links, no new claims.
7. Read the result aloud in your head. Any sentence you wouldn't say to a colleague gets rewritten.

## Check before you hand it over

- [ ] One form of address (তুমি or আপনি) throughout
- [ ] Titles and headings sound Bangla
- [ ] No sentence that mirrors English word order or passive voice
- [ ] Everyday words in Bangla script; names, code and IDs in English with hyphenated suffixes
- [ ] Bangla digits in prose, Latin digits in code, versions and IDs
- [ ] No italics on Bangla text
- [ ] None of the anti-AI patterns above
- [ ] Every fact, ID and link from the source is still there

## Reference files

- [references/examples.md](references/examples.md): before/after pairs for common doc types
- [references/word-choices.md](references/word-choices.md): which words go in Bangla script and which stay in English
