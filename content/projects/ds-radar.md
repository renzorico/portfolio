---
title: ds-radar
slug: ds-radar
tags: ["Python", "LLM", "Agents", "Job Search", "Automation"]
status: in-progress
summary: An agent pipeline that monitors job boards, scores listings against a target profile, and surfaces the most relevant opportunities — without manual trawling.
links:
  github: null
  live: null
  demo: null
---

## What it is
ds-radar is a job-search agent system that automates the monitoring, filtering, and ranking of data science job listings. It runs on a schedule, pulls listings from multiple sources, and returns a curated shortlist.

## Why it exists
Job searching is high-volume and low-signal. Most listings are irrelevant to any given candidate. The manual loop — search, filter, evaluate, repeat — is time-consuming enough to create real friction.

## How it works
The pipeline has roughly these stages:
1. **Ingestion** — scrapes or calls APIs from target job boards on a schedule
2. **Parsing** — extracts structured fields (title, skills, seniority, location) from unstructured listings
3. **Scoring** — an LLM agent evaluates each listing against a target profile and produces a relevance score with brief reasoning
4. **Delivery** — outputs a ranked shortlist, optionally to a Notion database or email

## Stack
- Python — orchestration and scraping
- LLM via API — scoring agent
- [Scheduler: Prefect / cron — TBD]
- [Storage: SQLite / Notion API — TBD]

## What I'd do differently
[To be filled in once the project reaches a stable state.]
