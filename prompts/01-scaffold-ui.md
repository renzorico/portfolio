# Prompt 01 — Init and Scaffold

You are the Architect.

Read `docs/architecture.md` before proceeding.

## Step 1 — Install dependencies
```
npm install gray-matter remark remark-html
npm install next react react-dom typescript tailwindcss @types/react @types/node
npx shadcn@latest init
```

## Step 2 — Scaffold files
Create only shells — no implementation logic.

- `app/layout.tsx` — root layout with Geist fonts and `dark` class on `<html>`
- `app/page.tsx` — homepage shell with empty section placeholders
- `app/projects/[slug]/page.tsx` — dynamic project page shell
- `app/data/projects.ts` — function signatures only, no body
- `app/data/profile.ts` — imports and re-exports `content/profile.json`
- `app/styles/globals.css` — Tailwind base imports only
- `tailwind.config.ts` — Geist fonts, zinc palette, `darkMode: 'class'`
- `next.config.ts` — minimal; no experimental flags

No logic. No content rendering. Structure only.
