---
title: Don't water the field while it's raining
description: My part of AgriSenseNet, a precision-agriculture IoT platform, was irrigation scheduling and backend testing. Here's how a simple rule turned into a lesson about React state.
date: 2026-12-04
tags: react, iot, testing, agriculture
cover: /images/projects/agrisensenet.jpg
---

AgriSenseNet (Cropwise) was our Semester 4 group project: a precision-agriculture platform spread over more than 25 repositories. ESP32 sensors in the field stream readings over MQTT, a Go bridge passes them to Kafka, a FastAPI backend serves them, and a team of us built machine-learning models, dashboards and mobile apps on top.

The project was split into subgroups. Mine handled the dashboard and backend, and within it, my part was **automation and testing**: the irrigation page, and the backend's test suite.

## The irrigation page

An irrigation controller sounds simple: zones, schedules and a start button. The value is in deciding **when not to water**.

What I built:

- **Schedules per zone**, with an editable duration, a calendar to pick dates, and a runner that starts a zone when its schedule comes due.
- **Moisture-based automation.** Soil below 30% moisture counts as dry, and above 75% as saturated.
- **Weather awareness.** The page reads the forecast from Open-Meteo, and **blocks watering when rain is coming**. Watering just before a storm wastes water and can damage the crop.
- **Sri Lankan public holidays** synced from a calendar feed and highlighted, and schedules exportable as a calendar file.
- **A Stop All button,** and a log of how much water each zone used.

## The bug that taught me React

The hardest bug wasn't about farming. **Stop All didn't always stop everything.**

The schedule runner was a timer created when the page loaded. A function created at that moment remembers the state from that moment, which in React is called a *stale closure*. So when Stop All ran inside that old timer, it saw the old list of running zones, and zones started after the timer was created kept running.

The fix was to keep the timer in a React ref instead of state, and read the current values through it. That also stopped the page re-rendering every time the timer ticked. It's a small change, but I now look for stale closures in every `setInterval` I write.

Other fixes from the same pass: schedules and the water log now survive a page refresh, the holiday feed parser handles messy calendar files, and the weather call retries when the network is slow.

## Testing a backend that depends on everyone

Our backend sat between three other subgroups: sensors over Kafka, AI models over HTTP, and the infrastructure team's authentication and monitoring. Testing it meant testing without any of them running.

So the suite runs with authentication in mock mode and Kafka switched off, and covers:

- **unit tests** for the data models, mock authentication and how sensor messages are combined,
- **integration tests** for each route, including what happens when the AI service is down (the backend should return a 502, not crash),
- **API tests** for status codes and response formats,
- **security tests** with injection-style inputs, wrong HTTP methods and error messages that might leak internals,
- **Kafka parsing tests** that need no broker,
- plus a live smoke test script and a load-test profile.

I published the suite and a written test report as the subgroup's testing deliverable.

## What I learned

- **The best automation is the one that decides not to act.**
- **Timers plus React state need care.** Use a ref when a long-lived callback needs current values.
- **Mock the neighbours.** In a multi-team system, tests that need everyone else's services running don't get run.

The dashboard is on [GitHub](https://github.com/AgriSenseNet/agri-dashboard).
