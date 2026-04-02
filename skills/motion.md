# Skill: Motion

## When to load
Only after core UI is complete and functional. Motion is the last layer.

## Philosophy
Motion should communicate, not decorate.
Every animation must have a reason: entrance, state change, feedback, or navigation.

## Approved patterns

### Entrance animations
- Fade in + slight upward translate on scroll into view
- Stagger children in a grid (50ms between items)
- Keep duration under 300ms

### State transitions
- Hover: scale or color shift, 150ms ease-out
- Focus: ring appearance, no transition needed
- Link underline: width expand from left

### Page transitions
- Keep it simple. A fade on route change is enough.
- Avoid slide transitions on a portfolio — they feel slow.

## Tools
- **Framer Motion** (`motion/react`) — use for component-level animations
- **CSS transitions** — preferred for simple hover/focus states
- No GSAP, no custom canvas animations unless the project requires it

## Implementation rules
- Wrap animated components in `'use client'`
- Respect `prefers-reduced-motion`: always provide a no-motion fallback
  ```ts
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ```
- Do not animate layout — only `opacity` and `transform`
- No infinite loops unless user-triggered

## Do not
- Animate before the page is usable
- Add motion to every element
- Use spring animations with visible overshoot on utility UI
