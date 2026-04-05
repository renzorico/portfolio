---
title: BJJ Universe
slug: bjj-universe
tags: ["TypeScript", "React", "Graph Analytics", "Sigma.js", "Data Visualization"]
status: in-progress
summary: A graph-first exploration platform for Brazilian Jiu-Jitsu competition networks. Athletes as nodes, matches as directed edges, built over the full ADCC historical dataset.
links:
  github: https://github.com/renzorico/bjj-universe
  live: https://renzorico.github.io/bjj-universe/
  demo: null
---

## What it is
BJJ Universe is a graph analytics platform for Brazilian Jiu-Jitsu competition data. It ingests the full ADCC (Abu Dhabi Combat Club) historical dataset — 1,028 matches across 531 athletes spanning 1998 to 2024 — and models it as a directed graph where athletes are nodes and matches are winner-to-loser edges.

## Why it exists
BJJ competition records are scattered across flat spreadsheets and result pages with no structural representation. Rivalries, dominant eras, bridge athletes between communities, and isolated clusters are invisible in tabular data. No existing tool models the sport as a network.

## How it works
The data pipeline ingests raw CSV data from Kaggle, reconciles it against official ADCC event pages, normalizes it into canonical domain entities (Athlete, Match, Event), then derives graph view models with metrics like wins, losses, bridge scores, and positional layout. The UI renders a 3D force-directed graph via Sigma.js where users can explore the network by era, weight class, and event.

## Stack
- React 19 with strict TypeScript
- Graphology for graph data structures
- Sigma.js 3D and Three.js for rendering
- Vite for build tooling
- Tailwind CSS v4
- Vitest and React Testing Library for unit/component tests
- Playwright for E2E smoke coverage

## Current status
Phase 1 complete: validated dataset, full test coverage, deployed to GitHub Pages. Phase 2 active: 3D force-graph rendering, mobile responsive layout, athlete detail panels, filtering by era and division.
