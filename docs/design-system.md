# Design System

## Principles
- Dark mode default
- Zinc/neutral palette, one accent color
- Type and spacing create hierarchy — not color
- No gradients, no glassmorphism, no decorative borders

## Fonts
- **Interface**: Geist Sans (`font-sans`)
- **Code / IDs / tags**: Geist Mono (`font-mono`)

## Color palette
| Token | Usage |
|---|---|
| `zinc-950` | Background |
| `zinc-900` | Card background |
| `zinc-700` | Borders |
| `zinc-400` | Secondary text |
| `zinc-100` | Primary text |
| `sky-400` | Accent (links, active states) |

One accent. Do not introduce additional accent colors.

## Typography scale
| Class | Usage |
|---|---|
| `text-4xl font-semibold` | Page title / hero name |
| `text-xl` | Section headings |
| `text-base` | Body copy |
| `text-sm text-zinc-400` | Metadata, tags, captions |
| `font-mono text-sm` | Code, slugs, tech tags |

## Spacing
- Section gaps: `py-20` on desktop, `py-12` on mobile
- Card padding: `p-6`
- Content max-width: `max-w-3xl` for prose, `max-w-5xl` for grids

## Components (shadcn/ui)
- `Card` — project grid items
- `Badge` — tags
- `Button` — CTAs and external links
- `Separator` — section dividers
- No custom components unless shadcn doesn't cover it

## States
Every component must have: default, hover, focus (keyboard), and empty state.
Loading state required on any async boundary.
