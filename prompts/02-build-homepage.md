# Prompt 02 — Build Homepage

You are the Builder.

Read before proceeding:
- `docs/design-system.md`
- `docs/navigation.md`
- `skills/ui-builder.md`

Task: Build the full homepage (`app/page.tsx`) with these sections:

1. **Hero** (`app/sections/Hero.tsx`)
   - Name, title, tagline from `content/profile.json`
   - Links: GitHub, LinkedIn
   - No image, no avatar

2. **About** (`app/sections/About.tsx`)
   - Bio from `content/profile.json`
   - 2–3 sentences max

3. **Projects** (`app/sections/ProjectGrid.tsx`)
   - 2×2 grid of `ProjectCard` components
   - Data from `app/data/projects.ts`
   - Each card: title, summary, tags, link to `/projects/[slug]`

Build `app/components/ProjectCard.tsx` as a shadcn/ui Card with Badge tags.

Constraints:
- Server Components throughout
- Dark background (`bg-zinc-950`)
- Follow `docs/design-system.md` exactly for tokens
- No animations yet
