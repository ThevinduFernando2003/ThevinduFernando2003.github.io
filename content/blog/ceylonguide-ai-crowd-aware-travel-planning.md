---
title: "CeylonGuide AI: a travel planner that steers tourists away from the crowds"
description: How I built a multilingual, crowd-aware trip planner and local-operator marketplace for the SLTDA Tourism Start-Up Competition 2026.
date: 2026-12-04
tags: ai, nextjs, fastapi, tourism
cover: /images/projects/ceylonguide-ai.jpg
---

CeylonGuide AI was my entry for the SLTDA Tourism Start-Up Competition 2026: a multilingual travel companion for Sri Lanka, plus a marketplace where small local operators can be booked over WhatsApp.

## Three problems, one product

1. **Planning a trip here is hard for visitors.** Information is scattered, and much of it isn't in their language.
2. **The famous sites get overcrowded** while equally beautiful places nearby stay empty.
3. **Small local operators are hard to find,** and they mostly work on WhatsApp, not booking platforms.

So the product has three parts: a planner you can talk to in your own language, by voice or chat; an itinerary engine that knows about crowds; and a marketplace for verified local operators.

## Crowd-aware itineraries

This was the core idea. The planner doesn't just list the top attractions. It estimates how busy each one will be, and when a site is predicted to be very crowded, it suggests a better option.

In the demo, a German visitor asks for a seven-day trip. Sigiriya at 10 a.m. is forecast above 80% busy, so the planner swaps it for a sunrise climb of **Pidurangala**, the rock next door with a view of Sigiriya itself.

Behind that is a forecast model for national tourist arrivals, eight weeks ahead, using peak seasons, Poya and holiday weeks, and the post-COVID growth trend. I set a rule before training: it had to beat a seasonal-naive baseline (last year's value for the same week) by at least 15%. On the seed data, it beat it by 74%.

The forecast was trained on seed data that follows the pattern of SLTDA's published arrival figures, not on live visitor counts, so it proves the pipeline rather than the prediction.

## The bug that made every trip seven days long

My first version had a bad flaw. Whatever you asked for, the planner returned the **same fixed seven-day route**, Cultural Triangle then South Coast. Ask for "a 2-day South Coast trip" and you got seven days across the whole island.

The fix was to actually understand the request. I wrote a small parser that reads the number of days, the regions and the interests from free text, in English and German, including words like "a weekend" or "a week". The planner now builds the trip from that, and a test makes sure a two-day request never comes back as seven.

## Working with no API keys

Competition demos fail in the worst possible moment, usually because of an expired key or a bad network. So every external service sits behind an adapter with caching, retries and a **mock mode**. With no keys at all, the whole demo still runs.

The AI layer tries Gemini first, falls back to OpenAI, and falls back again to a scripted response if both fail. I started with Anthropic's Claude and replaced it with this chain to stay inside the competition's cost ceiling of US$150 a month.

## The marketplace

A local operator can sign up in Sinhala. AI writes their listing in eight languages, and a WhatsApp welcome message goes out. A tourist books, gets a QR confirmation, and the operator gets the booking on WhatsApp, where they already work. An admin dashboard shows the arrivals forecast and a queue for verifying operators.

## What I'd do differently

- **Test the input end to end earlier.** The seven-day bug was obvious the moment someone typed a real request, and it survived because my tests used the same prompt as my demo.
- **Be explicit about data.** A forecast that beats a baseline on seed data proves the pipeline, not the prediction.

The code is on [GitHub](https://github.com/ThevinduFernando2003/CeylonGuide-AI), and there's a [click-through demo](/demos/ceylonguide-ai/) on this site.
