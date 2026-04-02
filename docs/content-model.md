# Content Model

## Profile (`content/profile.json`)
```ts
{
  name: string
  title: string           // e.g. "Data Scientist"
  tagline: string         // one sentence, under 15 words
  location: string
  links: {
    github: string
    linkedin: string
    email: string
  }
  bio: string             // 2–3 sentences, no fluff
}
```

## Project (`content/projects/*.md`)
Each file has frontmatter + body.

### Frontmatter schema
```yaml
title: string
slug: string
tags: string[]           # e.g. ["NLP", "Python", "Streamlit"]
status: "live" | "archived" | "in-progress"
links:
  github: string | null
  live: string | null
  demo: string | null
summary: string          # 1–2 sentences, shown on card
```

### Body sections (Markdown)
```
## What it is
## Why it exists
## How it works
## Stack
## What I'd do differently
```

Not all sections required. Skip what doesn't apply.

## Writing (`content/writing/`)
Not in scope for v1. Placeholder directory only.

## Rules
- `summary` in frontmatter must stand alone (shown on project card without context)
- No invented numbers, users, or impact
- `tags` are technical terms, not marketing words
- `status` must be accurate
