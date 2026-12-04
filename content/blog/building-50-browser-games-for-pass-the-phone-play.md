---
title: Building 50 browser games for pass-the-phone play
description: A fan-made collection of survival-style mind games that runs offline, plays solo against bots or with friends on one phone, and ships to Android from the same code.
date: 2026-12-04
tags: javascript, game development, pwa, android
---

[Games Hub](https://games-hub-blue.vercel.app/#/) is an unofficial, fan-made collection of 50 game-show style mind games, inspired by shows like *The Devil's Plan* and *Alice in Borderland*, plus an arcade game. Every game has five levels, works offline, and plays either solo against bots or with two to five friends passing one phone around.

## The constraint: one phone, many players

Most of these games are about hidden information. In *King of Diamonds* or *Liar's Dice*, everyone picks secretly. On one shared phone, that's a real design problem: how do you show Alice her cards without Bob seeing them?

The answer is a **hand-off curtain**. The screen says *"Pass the phone — Alice: tap to reveal"*. Only after Alice taps does her screen appear. She hides it and passes the phone on, and Bob taps. In *Werewolf*, every human's role is revealed this way, one at a time, before the first night.

The second question was how to fill a table. A four-seat game with two people present seats **two humans and two bots**. Puzzle-style games work differently: players take turns playing the same game, and a leaderboard compares results.

## Bots that get harder

A solo player needs opponents worth beating, and five levels need five difficulties. So the bots scale with the level: winning a level unlocks the next, against tougher bots.

## No accounts, no servers

Everything lives on the device: progress, star ratings, and play statistics. An admin page shows which games are played most on that device, and can export the stats as a file. There's no account, no ads and no tracking. A shared leaderboard across devices would need a server, so it isn't built (yet).

## One codebase, two platforms

The games are plain JavaScript and canvas, served as a static site. A service worker makes it installable and playable offline. The same files are wrapped with Capacitor into an Android app.

GitHub Actions runs the tests, builds a debug APK on every push, and builds a signed release APK and Play Store bundle when I push a version tag. Getting there meant fixing a few CI-only problems: the Android SDK already installed on GitHub's runners, and Capacitor 7 needing JDK 21.

## Testing 50 games

With 50 games, I couldn't test by hand after every change. A jsdom test suite plays every game at two levels, solo and multiplayer, and drives the interface the way a player would: choosing a mode, renaming players, revealing roles, checking that bots fill empty seats.

Two lessons from that suite:

- **Random play makes flaky tests.** Tests that played random moves failed now and then for no real reason. I made them deterministic.
- **CI is slower than your laptop.** Games with deliberate pauses timed out on GitHub's runners, so their time limits are now based on what the game actually waits for.

## What I learned

- **Design for the physical setup.** The hand-off curtain mattered more than any single game.
- **Automate the boring checks early.** Fifty games is only manageable with a test that plays them all.
- **Not everything needs a server.**

Play it at [games-hub-blue.vercel.app](https://games-hub-blue.vercel.app/#/). It's an unofficial fan project, not affiliated with either show.
