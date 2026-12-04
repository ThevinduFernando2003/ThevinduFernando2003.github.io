---
title: "MedBridge AI: building a booking agent in a 12-hour hackathon"
description: At AgenTrix 2026 my team built a multi-agent healthcare navigator overnight. My part was booking. Here's how we split the work, and why the safety rules lived in code, not prompts.
date: 2026-12-04
tags: ai agents, python, hackathon, healthcare
cover: /images/projects/medbridge-ai.jpg
---

MedBridge AI is a healthcare navigator for Sri Lanka that my team, Dream_4, built in a 12-hour overnight hackathon at AgenTrix 2026. It helps people triage symptoms, book a doctor, compare medicine prices across pharmacies and get a second opinion on a medical report, **without ever giving a diagnosis**.

There were four of us. This post covers the parts I built, and the design decisions the whole team made.

## Splitting work four ways in one night

The biggest risk in a 12-hour team build isn't the code. It's four people editing the same files at 3 a.m.

So the first thing we did was agree on a **panel contract**: every screen is a separate file with a `render(user)` function, and each panel has one owner. I owned booking, Janidu owned chat and RAG, Nisal owned medicine and prescriptions, and Chanupa owned auth, emergencies and the specialist agents.

My first commit split the shared `models.py` into a package, with one file per domain, while keeping the old imports working. That meant I could change the booking schemas without touching anyone else's code.

## The booking agent

Booking uses a **Pydantic AI** agent with typed output, so the model can't return free text where the app expects a slot and a doctor. The agent works through tools: find doctors, find a slot, suggest the nearest alternatives when a slot is full, and book.

Two decisions I'd make again:

- **The agent never writes to the database directly.** Booking is a single database transaction, so two people can't book the same slot.
- **When the requested slot is full, offer three to five nearby alternatives** instead of a dead end.

## The bug: "book me in 2 weeks" set a reminder

The chat also detects future visits, like "come back in 2 weeks", and saves a reminder. That detector caught **"book me in 2 weeks"** too, so a booking request quietly became a reminder.

The fix was ordering: check for booking intent first, and only then look for a reminder. Pure reminder statements still work as before.

## Safety lived in code, not in prompts

This was the team's most important decision. A prompt can tell a model not to diagnose, but a prompt is a request, not a guarantee. So:

- **Emergency screening runs before any AI call,** as plain pattern matching in English and romanised Sinhala and Tamil. A confirmed emergency shows a one-tap link to 1990, Sri Lanka's free ambulance service.
- **The disclaimer is added by the interface,** not by the model, so a malformed reply can't leave it out.
- **Prescription photos are transcribed by AI, but the user must confirm the text** before any pharmacy lookup.
- **Every AI feature has a fallback** that works with no API key, so the demo survived a bad network.

## Honest about the data

Sri Lanka has no public API for pharmacy stock or doctor channelling. So doctors, slots and prices in MedBridge are seed data, labelled as seed data in the files, the logs and the interface. The agents reach that data only through typed tools, so swapping in a real data source means changing a tool, not the agents.

## After the hackathon

I went back to it afterwards and added what a real product would need: consent on signup, freshness labels on pharmacy prices, cancelling and rescheduling bookings, a reminder worker, role-based staff access, CSV price uploads for pharmacies, optional Postgres and a CI pipeline.

## What I learned

- **In a team hackathon, agree on file ownership before writing code.**
- **Rules that must never break belong in code.**
- **Fallbacks are a demo feature.** The demo that works offline is the demo that works.

The code is on [GitHub](https://github.com/ThevinduFernando2003/MedBridge-Dream4).
