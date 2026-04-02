# Prompt 03 — Build Project Page Template

You are the Builder.

Read before proceeding:
- `docs/design-system.md`
- `docs/content-model.md`
- `skills/ui-builder.md`
- `skills/content-loader.md`

Task: Build the dynamic project page at `app/projects/[slug]/page.tsx`.

The page should:
1. Load the correct `.md` file via `getProject(slug)` from `app/data/projects.ts`
2. Implement `generateStaticParams` to pre-render all 4 project pages
3. Render the frontmatter fields: title, tags (as Badges), status, and links
4. Render the Markdown body as HTML (use remark pipeline)
5. Show a "← Back" link to the homepage

Layout:
- Header: title + tags row + external link buttons
- Body: prose content (`max-w-3xl`, `prose` Tailwind plugin or equivalent)
- Footer: back link

Constraints:
- Server Component (no `'use client'`)
- `await params` — async params (Next.js 16)
- 404 via `notFound()` if slug doesn't match any file
