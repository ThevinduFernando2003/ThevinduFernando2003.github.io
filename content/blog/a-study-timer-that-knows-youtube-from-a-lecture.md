---
title: A study timer that can tell YouTube from a lecture
description: I turned a simple always-on-top countdown into a Pomodoro timer that notices when I drift off-task, and replaced its keyword list with a small trained classifier.
date: 2026-12-04
tags: python, machine learning, productivity, tkinter
---

The [Always-on-Top Timer](https://github.com/ThevinduFernando2003/Always-on-Top-Timer) started in March 2026 as a small countdown window that stays above every other app. In August, I turned it into a study tool: a Pomodoro timer (25 minutes of work, 5 of rest) that notices when I drift to entertainment.

## Keywords weren't enough

The timer reads the title of the active window. During a work block, if the title looks like entertainment, such as Netflix, TikTok or casual YouTube, it nudges you and shows how much time is left.

My first version matched keywords, and keywords fail in both directions. "YouTube" can be a lecture. "Series" can be a time-series tutorial. "Game" can be game theory.

So I replaced it with a small machine-learning model: **TF-IDF features and logistic regression**, trained on about 1,500 example window titles. Its prediction is used only when it's at least 55% confident, otherwise the app falls back to keywords. I wrote a separate set of tricky test titles that the model never saw in training, to prove it actually beats keyword matching rather than just assuming it does.

Feedback stays local: you can correct a classification and retrain the model on your own machine.

## The camera that's off by default

There's an optional webcam check that you're still at your desk. It's **off by default**, because a camera turning on unexpectedly is creepy.

When it can't open, it says **why**: no camera, camera in use by another app, or blocked by the operating system, with a button to open the right settings page. "Camera error" helps nobody.

Testing found a nasty surprise: a new major version of OpenCV had dropped the face-detection data the feature relied on. I pinned the version below it.

## Working on every operating system

Each OS needed its own fixes:

- **Staying on top:** some window managers quietly drop "always on top", so the app re-asserts it every so often.
- **Sound:** the first version only made sounds on Windows. It now plays bundled sound files on macOS and Linux too.
- **Window titles:** Linux needs a helper tool to read them.

There's a one-click launcher for Windows and a script for macOS and Linux. The first run downloads about 150–250 MB of packages, mostly for the classifier, so the launcher warns you first, so it doesn't look frozen.

## What I learned

- **Keyword rules break on the first interesting case.** A tiny model with a fallback is often enough.
- **Prove the improvement with held-out examples.**
- **Privacy defaults matter,** even in a tool only you use.
