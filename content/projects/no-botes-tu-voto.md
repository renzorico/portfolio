---
title: No botes tu voto
slug: no-botes-tu-voto
tags: ["Civic Tech", "NLP", "Colombia", "Elections", "Next.js", "Python"]
status: archived
summary: A Colombian voting advice application that matched voters to presidential candidates based on their positions on policy questions — built for the 2022 election cycle.
links:
  github: null
  live: null
  demo: null
---

## What it is
No botes tu voto ("don't waste your vote") is a voting advice application for the Colombian presidential election. Users answered a series of policy questions; the app matched them to the candidate whose stated positions most closely aligned.

## Why it exists
Colombian elections in 2022 featured a fragmented field with candidates across a wide ideological spectrum. Many voters — especially younger ones — struggled to distinguish candidates on substance rather than vibes or brand. A matching tool grounded in stated policy positions gave users a more structured basis for comparison.

## How it works
- Candidate positions were sourced from official debate transcripts, published platforms, and press statements
- Positions were structured into a comparable format by topic
- A similarity scoring function weighted user answers against candidate stances
- The frontend displayed match percentages with position-by-position breakdowns

## Stack
- [Frontend: Next.js or similar — verify]
- Python — data processing and position extraction
- [Hosting — verify]

## What I'd do differently
Position data is time-sensitive and hard to keep accurate — candidates shift their stated views. Sourcing and updating it manually was the biggest operational challenge. Automated extraction from transcripts would make future versions more maintainable.
