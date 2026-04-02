# Skill: Case Study Writer

## When to load
When writing or editing any file in `content/projects/`.

## Structure to follow
See `docs/content-model.md` for frontmatter schema.

Body sections in order:
1. **What it is** — one clear paragraph. No jargon until the reader has context.
2. **Why it exists** — the problem, not the solution. What was broken or missing?
3. **How it works** — technical description. Accurate, not exhaustive.
4. **Stack** — tools used and why (brief). Use `font-mono` tags in UI.
5. **What I'd do differently** — optional. Shows self-awareness. Skip if forced.

## Tone rules
- Write for a senior engineer who is slightly skeptical
- Specific > general. "Built a DAG with 5 steps using Prefect" > "designed a pipeline"
- Honest about limitations. "It only supports X" is fine.
- No passive voice. "I built" not "was built"

## Forbidden phrases
- passionate, innovative, impactful, scalable, robust, seamless
- "leveraged [tool] to..."
- "end-to-end solution"
- "real-world data"
- Any number you can't verify

## Card summary rules (`summary` frontmatter field)
- Max 2 sentences
- Must make sense without any other context
- Should answer: what is it, and why is it interesting

## Before submitting
- [ ] All frontmatter fields filled (or explicitly null)
- [ ] No invented metrics or user counts
- [ ] `links.live` or `links.github` present if the project is public
- [ ] Summary reads well in isolation
