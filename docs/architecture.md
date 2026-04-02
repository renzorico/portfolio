# Architecture

## Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Fonts**: Geist Sans + Geist Mono
- **Deployment**: Vercel
- **Content**: Markdown files in `content/` parsed at build time

## Route structure
```
/                  → Homepage (hero + project grid)
/projects/[slug]   → Individual project case study
/writing           → Optional: short-form writing (future)
```

## Component layers
```
app/
├── page.tsx                  → Homepage
├── projects/[slug]/page.tsx  → Project page (dynamic)
├── components/               → Shared UI primitives
├── sections/                 → Page-level layout sections
├── data/                     → Content loaders (reads content/)
└── styles/                   → Global CSS, Tailwind config
```

## Content loading
- Project content: `content/projects/*.md` → parsed with gray-matter + remark
- Profile data: `content/profile.json` → imported directly
- No CMS, no database. All static at build time.

## Rendering strategy
- All pages: SSG (static generation). No ISR needed — content is in the repo.
- No client components unless strictly required for interactivity.

