# Skill: UI Builder

## When to load
When writing any file in `app/components/`, `app/sections/`, or route files.

## Required reading
Load before building: `docs/architecture.md`, `docs/design-system.md`

## Component rules
- Default to Server Components. Add `'use client'` only for event handlers, browser APIs, or hooks.
- Push `'use client'` as far down the tree as possible.
- Use shadcn/ui primitives before building anything custom.
- All styling via Tailwind utility classes — no inline styles, no CSS modules (except globals).

## File placement
```
app/components/   → Shared primitives (Button, Card wrapper, Badge, Nav)
app/sections/     → Page-level layout blocks (Hero, ProjectGrid, About)
app/[route]/      → page.tsx, layout.tsx only — no logic
app/data/         → Content loaders and data fetching utilities
```

## Naming conventions
- Components: PascalCase (`ProjectCard.tsx`)
- Utilities: camelCase (`loadProjects.ts`)
- One component per file

## Responsive defaults
- Mobile-first
- Grid: `grid-cols-1 md:grid-cols-2` for project cards
- Prose: `max-w-3xl mx-auto px-4`

## Accessibility
- All interactive elements keyboard-navigable
- Images: always `alt` text
- External links: `target="_blank" rel="noopener noreferrer"`
- Color contrast: WCAG AA minimum

## Do not
- Build custom modal systems (use shadcn/ui Dialog)
- Add animations before core UI is complete (see `skills/motion.md`)
- Import third-party UI libraries beyond shadcn/ui and Tailwind
