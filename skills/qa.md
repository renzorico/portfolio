# Skill: QA

## When to load
Before marking any feature or page complete. Load as the Reviewer role.

## Pre-launch checklist

### Functionality
- [ ] All 4 project pages render without errors
- [ ] All external links open correctly (GitHub, live demos)
- [ ] No 404s on any internal route
- [ ] `generateStaticParams` covers all slugs

### Content
- [ ] No placeholder text remaining (`TBD`, `Lorem ipsum`, `[TODO]`)
- [ ] All frontmatter fields populated or explicitly `null`
- [ ] No invented metrics or unverified claims
- [ ] Project summaries are legible standalone (on the card)

### Design
- [ ] Dark mode renders correctly on all pages
- [ ] Mobile layout works at 375px and 390px width
- [ ] No horizontal scroll on any viewport
- [ ] Font loads (Geist Sans + Geist Mono visible)
- [ ] Zinc palette consistent — no rogue colors

### Accessibility
- [ ] All images have `alt` text
- [ ] Keyboard navigation works through the full page
- [ ] Focus rings visible on interactive elements
- [ ] Color contrast passes WCAG AA

### Performance (Vercel)
- [ ] No large unoptimized images (use `next/image`)
- [ ] No unused client-side bundles
- [ ] `next build` completes without warnings

### Code
- [ ] TypeScript: no `any` without a comment explaining why
- [ ] No `console.log` in production code
- [ ] No hardcoded personal data outside `content/profile.json`

## How to report issues
Format each finding as:
```
[SEVERITY] Component/page — description
→ Fix: suggested resolution
```
Severity: CRITICAL (broken) · MINOR (wrong) · NIT (polish)
