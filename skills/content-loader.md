# Skill: Content Loader

## When to load
When writing any utility in `app/data/` that reads from `content/`.

## Required packages
```
gray-matter   — parse Markdown frontmatter
remark        — parse Markdown body to HTML
remark-html   — serialize remark AST to HTML string
```

## Core pattern

```ts
// app/data/projects.ts
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const PROJECTS_DIR = path.join(process.cwd(), 'content/projects')

export type ProjectFrontmatter = {
  title: string
  slug: string
  tags: string[]
  status: 'live' | 'archived' | 'in-progress'
  summary: string
  links: {
    github: string | null
    live: string | null
    demo: string | null
  }
}

export function getProjects(): ProjectFrontmatter[] {
  const files = fs.readdirSync(PROJECTS_DIR)
  return files
    .filter(f => f.endsWith('.md'))
    .map(f => {
      const raw = fs.readFileSync(path.join(PROJECTS_DIR, f), 'utf8')
      const { data } = matter(raw)
      return data as ProjectFrontmatter
    })
}

export async function getProject(slug: string) {
  const file = path.join(PROJECTS_DIR, `${slug}.md`)
  const raw = fs.readFileSync(file, 'utf8')
  const { data, content } = matter(raw)
  // Parse body to HTML using remark
  return { meta: data as ProjectFrontmatter, content }
}
```

## Static generation
Use `generateStaticParams` in `app/projects/[slug]/page.tsx`:
```ts
export async function generateStaticParams() {
  return getProjects().map(p => ({ slug: p.slug }))
}
```

## Profile
```ts
// app/data/profile.ts
import profile from '@/content/profile.json'
export { profile }
```

## Rules
- All content loading runs server-side only — no `'use client'`
- Never `fetch()` local files — use `fs` directly
- Cache is automatic with SSG; no manual caching needed
- If `content/` file is missing, throw a descriptive error, not a silent undefined
