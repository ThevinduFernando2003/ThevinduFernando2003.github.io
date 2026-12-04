---
title: Live swim-meet scoring from result PDFs, with a human in the loop
description: Swim meets publish results as PDFs. I built a platform that reads them with AI, makes an official check every row, and updates every leaderboard live.
date: 2026-12-04
tags: nextjs, supabase, ai, sports
cover: /images/projects/swim-scoring.jpg
---

I've been a competitive swimmer most of my life. At a championship, results come out of the timing system as a PDF per event, and somebody has to turn dozens of PDFs into team standings, by hand, while the meet is still running.

So I built a [scoring platform](https://swim-scoring-app.vercel.app) that does it live.

## The flow

An official uploads one event's result PDF. AI extracts the table: names, team codes, places, times, and DNS or DQ codes. The official checks it and clicks **Confirm & Publish**. Every open leaderboard updates without a refresh.

The most important design decision is in the middle of that sentence: **the AI never touches the scoreboard.** Extraction only fills a review table. Nothing scores until a human confirms it.

## Why a human has to confirm

AI is very good at reading tables and still wrong sometimes: a misread name, a team code that doesn't exist, a time put in the wrong column. On a scoreboard, one silent mistake moves a team's standing, and nobody notices until the prize-giving.

So the review screen is the safety layer:

- every cell can be edited,
- **unknown team codes are shown in red, and Confirm stays blocked** until they're fixed,
- a preview column shows the points each row will award,
- and near-duplicate swimmer names are flagged rather than merged automatically, because "A. Perera" and "A Perera" might be one swimmer or two.

If the AI is down, officials can type the table themselves. Extraction is the fast path, not the only one.

## Scoring rules that sound simple

Each meet has its own points table. The Inter-Uni meet uses 7-5-4-3-2-1 for individual events and 10-7-5-3-2-1 for relays. The rules around that table took more thought:

- only **finished** swims score; DNS, DQ, DNF, NS and WD score 0,
- ties break on count-back: more first places, then more seconds, and so on,
- if a result is corrected, the new results **replace** the old ones instead of adding to them,
- and if someone changes the points table mid-meet, the app asks whether to keep existing scores or recalculate everything.

Every published event links to its original PDF, so any dispute can be settled against the source.

## From one meet to many

The first version ran one meet. In version 2 it became a platform: any number of meets, each with its own teams, schedule, points table and officials, plus roles for officials, meet admins and a super admin.

I upgraded the live database with an additive migration instead of rewriting the schema, so the existing meet's results carried over untouched. Postgres row-level security enforces who can do what: draft meets stay hidden, and an official for one meet can't write to another.

## Bugs worth remembering

- **The app always called Anthropic first**, so with only an OpenAI key configured, extraction failed with an invalid-key error and left a blank review table. It now uses whichever provider is configured.
- **The Vercel build failed** because a lockfile generated on Windows had entries with no version, which crashes npm on Linux.
- **CI broke on Node 22** because a Node flag the test runner used had been removed. The tests now pick the right option for the Node version.
- **The AI bill:** extraction is rate-limited per user, so a stuck upload loop can't run up costs.

## Built to hand over

A tool for a federation has to outlive its developer. So the repository includes a non-technical guide to running a meet, a runbook for when the site or database is down, a handover guide for transferring the accounts and billing, and a CI check that fails the build if an API key is ever committed.

## What I learned

- **Put AI where a mistake is cheap,** and a human where a mistake is expensive.
- **Domain knowledge is a feature.** Count-back, relays and DQ codes came from years at the pool, not from a spec.
- **Design for the day you leave.** Docs for operators matter as much as docs for developers.

The code is on [GitHub](https://github.com/ThevinduFernando2003/Swim-scoring-App).
