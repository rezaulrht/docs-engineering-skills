---
name: docs-diagrams
description: Use when a doc would explain structure or flow better as a picture ("draw the architecture", "add an ERD", "diagram this workflow", "sequence diagram for login"). Decides whether a diagram helps and writes it as Mermaid text with real names from the code.
---

# Docs diagrams

A diagram earns its place when it shows structure or flow faster than prose can. Saved as an image, it goes stale: nobody knows which tool drew it or where the source is. Written as Mermaid text in the Markdown file, it is versioned, reviewed in PRs and rendered by GitHub, GitLab and most docs sites.

## Decide first

Draw when the reader needs to see:

| Situation | Diagram | Mermaid type |
|---|---|---|
| The system, its users and the outside services it talks to | C4 Context | `flowchart` (or `C4Context`) |
| Deployables and data stores, and what talks to what | C4 Container | `flowchart` (or `C4Container`) |
| Tables and relationships | ERD | `erDiagram` |
| A status field with rules about how it changes | State machine | `stateDiagram-v2` |
| Three or more parties exchanging messages in order (browser, API, payment provider, webhook) | Sequence | `sequenceDiagram` |
| A workflow with branches or loops | Flowchart | `flowchart` |

Skip the diagram when:

- the content is a list (the five env vars, the three roles);
- the steps are linear with no branches (a numbered list reads faster);
- the diagram would restate a table that is already on the page;
- the structure is trivial (one service, one database).

Most systems need only the Context and Container levels of C4. Go to Component level only for a module a newcomer can't follow without it.

## How to draw

1. **Use real names.** Boxes carry the names used in the code and the glossary (`LeaveService`, `leave_requests`, `PENDING`), plus the technology for containers ("Backend API<br/>Express"). Never "Service A".
2. **One idea per diagram.** If the caption needs "and", split it.
3. **Caption every diagram** with one line under it saying what to notice: *Cache and queue share one Redis instance; see TD-001.* Use italics in English docs. In Bangla docs, write the caption as plain text starting with "ছবি:", because Bangla fonts have no true italic.
4. **Keep it small.** Aim for 12 or fewer nodes. Larger diagrams are a sign the diagram holds two ideas.
5. **Label edges with the verb or protocol** when it isn't obvious: `api -->|SMTP| mail`.
6. **Show only what the schema or code can't say quickly.** In an ERD, include keys and the columns that carry meaning; skip timestamps and audit columns.
7. **Put it where the reader is**: the container diagram at the top of `docs/architecture.md`, the state machine in the feature doc, the ERD in the data doc.
8. **Check it renders.** Mermaid syntax errors show as a red box on GitHub. If a renderer is available (`npx -p @mermaid-js/mermaid-cli mmdc -i file.md -o /tmp/out.svg`), run it; otherwise re-read the syntax against the examples in [references/mermaid-patterns.md](references/mermaid-patterns.md).

## Rules

- Never commit a diagram only as an image. If the user has an existing PNG or draw.io file, recreate it in Mermaid and keep the original only if they ask.
- Quote labels that contain parentheses, slashes or other special characters: `A["Backend API (Express)"]`.
- Don't style with colours unless colour carries meaning, and then say what it means in the caption.
- When the code changes the thing a diagram shows (a new service, a new status), update the diagram in the same PR.

## Reference files

- [references/mermaid-patterns.md](references/mermaid-patterns.md): tested patterns for each diagram type, with captions
