---
title: The London Bible
slug: the-london-bible
tags: ["Data Exploration", "Geospatial", "Python", "London", "Open Data"]
status: in-progress
summary: A data project exploring London through publicly available datasets — transit, demographics, urban patterns — with the goal of building an opinionated analytical reference for the city.
links:
  github: null
  live: null
  demo: null
---

## What it is
The London Bible is a personal data project: an attempt to understand London analytically. It pulls from open data sources — TfL, ONS, OS, LSOA-level census data — and builds a set of exploratory analyses and visualisations.

## Why it exists
London has an unusually rich ecosystem of open data. Most of it sits unused in CSV files on data.gov.uk. This project is part curiosity, part technical exercise: what can you actually learn about a city if you put the datasets together?

## How it works
The project is structured as a collection of analyses, each focused on a question:
- How does transit access vary by ward?
- What do rental prices look like at borough level over time?
- Where are the demographic edges — the places where one neighbourhood transitions sharply into another?

Each analysis lives in a notebook or script, with outputs published as interactive charts or maps.

## Stack
- Python (pandas, geopandas, shapely)
- Jupyter notebooks
- Folium or Kepler.gl for maps
- [Deployment: TBD]

## Data sources
- TfL open data
- ONS / Census 2021
- Land Registry price paid data
- OS OpenData

## What I'd do differently
[To be updated as the project evolves.]
