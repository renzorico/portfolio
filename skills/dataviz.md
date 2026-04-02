# Skill: Dataviz

## When to load
When embedding charts, maps, or data visuals in any project case study page.

## Guiding principle
Every chart on this portfolio is evidence of the work, not decoration.
If a visual doesn't show something the text can't, cut it.

## Chart library
- **Recharts** — for standard charts (bar, line, scatter) inside React
- **Observable Plot** — for exploratory/bespoke charts (load via CDN or npm)
- Avoid D3 directly unless no library covers the need

## Usage pattern
Charts live in `app/components/charts/`. Each chart is a `'use client'` component.

```tsx
// app/components/charts/SpeechesTimeline.tsx
'use client'
import { LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts'
```

## Map / geospatial
- Use **react-map-gl** with Mapbox or **Leaflet** for interactive maps
- Static maps: use a screenshot as `next/image` — no library overhead
- London project may need tile layers; use Mapbox GL if so

## Embedded Streamlit apps
- Use `<iframe>` for Streamlit embeds where possible
- Wrap in a container with `aspect-ratio: 16/9` and a loading fallback
- Note any CORS or embedding restrictions in the project's `.md` file

## Design rules
- Match chart colors to the design system palette (zinc + sky-400 accent)
- No chart titles inside the SVG — use Markdown headings above
- Always include axis labels
- Avoid pie charts

## Performance
- Lazy-load chart components with `next/dynamic`
- Do not embed large datasets inline — load from `app/data/` or `public/`
