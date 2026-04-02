# Portfolio — Claude Code Instructions

## What this is
Static portfolio for a data scientist. Four projects. No database, no auth, no AI features.

## Stack
Next.js 16 (App Router) · TypeScript · Tailwind CSS · shadcn/ui · Vercel

## Code rules
- Server Components by default. `'use client'` only when the component needs interactivity or browser APIs.
- All pages are SSG — no dynamic rendering, no ISR.
- `await params` for dynamic segments (Next.js 16 async params).
- Tailwind utility classes only — no inline styles, no CSS modules except `globals.css`.

## Content rules
- `content/` is the single source of truth for all text and data.
- No invented metrics, user counts, or results.
- Writing: specific and direct. Cut anything that could appear on any portfolio.

## Repo map
- `docs/` — decisions and reference; read before building
- `skills/` — task-specific guides; load the relevant one per session
- `prompts/` — ordered session prompts for building the site (start with `01`)
- `AGENTS.md` — six roles; state the role at the start of each session
