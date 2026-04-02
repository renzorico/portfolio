# renzorico/portfolio

Interactive portfolio for a data scientist — built for technical hiring teams.

## Projects featured
- **ds-radar** — job-search agent pipeline
- **UN Speeches** — NLP analysis of UN General Assembly speeches (Streamlit)
- **No botes tu voto** — Colombian election matching site
- **The London Bible** — data exploration of London

## Stack
Next.js 16 · TypeScript · Tailwind CSS · shadcn/ui · Vercel

## Repo structure
| Path | Purpose |
|---|---|
| `content/` | All copy, structured data, and project writeups |
| `app/` | Next.js application (components, sections, styles) |
| `docs/` | Architecture, design, and content decisions |
| `skills/` | Modular Claude prompts for specific tasks |
| `prompts/` | Ordered session prompts for building the site |
| `public/` | Static assets |

## Development workflow
This repo is designed for Claude Code-first development. Read `CLAUDE.md` before starting. Load the relevant `skills/*.md` before each task type.

## Agents
Six focused roles are defined in `AGENTS.md`: Strategist, Architect, Designer, Builder, Editor, Reviewer.
