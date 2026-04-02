---
title: UN General Assembly Speeches
slug: un-speeches
tags: ["NLP", "Python", "Streamlit", "Text Analysis", "Political Science"]
status: live
summary: An interactive Streamlit app for exploring patterns in UN General Assembly speeches — topics, sentiment, and language trends across countries and years.
links:
  github: null
  live: null
  demo: null
---

## What it is
A Streamlit application that lets users explore the corpus of UN General Assembly speeches. The app surfaces thematic patterns, sentiment trends, and country-level language differences across the available dataset.

## Why it exists
UN speeches are publicly available but rarely explored interactively. The corpus is large enough that patterns aren't obvious on first read, and most existing analyses are static. An interactive tool lets a user ask their own questions.

## How it works
- The speech corpus is preprocessed and stored in a structured format
- Topic modeling (e.g. LDA or NMF) extracts recurring themes
- Sentiment analysis tracks tone over time per country or region
- The Streamlit UI exposes filters for country, year range, and topic

## Stack
- Python (pandas, scikit-learn, NLTK or spaCy)
- Streamlit
- [Data source: UN General Assembly official records / Kaggle dataset — verify]
- Plotly or Altair for charts

## What I'd do differently
Streamlit was the right choice for a fast prototype, but the interactivity has limits. A richer frontend with Observable or a React app would allow more nuanced exploration. Worth revisiting if this gets real usage.
