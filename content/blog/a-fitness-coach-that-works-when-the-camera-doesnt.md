---
title: A fitness coach that still works when the camera doesn't
description: I built an AI personal trainer with on-device pose tracking, and designed it so the workout never depends on the camera.
date: 2026-12-04
tags: react, nodejs, computer vision, fitness
---

[Fitness Coach](https://github.com/ThevinduFernando2003/Fitness-Coach) is a personal-trainer web app. It builds a weekly plan, runs your session with work and rest clocks, counts reps and times yoga holds with your webcam, and afterwards scores how closely you followed the plan.

## The main rule: clocks always run

Camera-based fitness apps have a common failure: the camera loses you, and the workout stalls. You moved out of frame, the light changed, or you denied camera access, and now the app is waiting for reps it can't see.

So I made one rule before writing any code: **the clocks always run**. The camera helps when it can, and the workout never depends on it.

- If you deny camera access, the session runs on timers.
- If pose tracking loses you for **5 seconds**, the app switches to the timer and tells you.
- You can always tap "Use timer" yourself.

## Counting reps without false counts

Pose tracking runs in the browser with MediaPipe, so **video never leaves your device**. The server only stores counts, times and scores.

Counting a squat means watching a joint angle go down past one threshold and back up past another. Using a single threshold makes jittery tracking count one rep as three. So each exercise is a small state machine with **hysteresis**: two thresholds, with a gap between them, and a rep only counts after a full down-and-up.

## Scoring whether you followed the plan

At the end of a session, the server scores how closely you followed **both work and rest**. Rest is part of training, and over-resting or skipping it changes the workout. A session where you skip a set or rest too long comes back as "partial" or "off plan", not 100%.

Calories are calculated with the standard MET formula (MET × 3.5 × body weight ÷ 200 × minutes) and are always labelled as **estimates**. The tests pin known cases: 70 kg for 2 minutes at MET 5 must give 12.3 kcal.

## Planning before code

I wrote a planning pack first: a project plan, a feasibility study and a requirements spec. I then tracked every module against it, marking each one done or "specified" (designed but not built). That kept me honest about what the app actually does, versus what I planned.

Later additions included ready-made sets (upper body, legs, full body) with easy, medium and hard versions. The harder versions increase the work and **leave rest unchanged**, and a test makes sure of it. I also added reminders, alarms, a to-do list, daily challenges, and sounds when a set starts and ends.

## What I learned

- **Design for the sensor failing.** It will.
- **Hysteresis beats a single threshold** for anything measured from a noisy signal.
- **Label estimates as estimates.**
