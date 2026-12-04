---
title: What you can't learn from the Netflix catalogue
description: I built six models and an analytics engine on Netflix's title list. The most important part was refusing to claim what the data can't show.
date: 2026-12-04
tags: machine learning, data science, python, statistics
---

The [Netflix Content Analytics Engine](https://github.com/ThevinduFernando2003/Netflix-Content-Analytics-Engine) began with a set of tasks from my internship at Auspify: a recommender, a movie-versus-show predictor, a maturity-rating classifier and a segmentation model, all on Netflix's catalogue of 8,790 titles. I then combined them into one engine with an API and a dashboard.

The most important thing I learned had nothing to do with model accuracy.

## The data can't measure success

The dataset has each title's type, title, director, country, date added, release year, rating, duration and genres. It does **not** have views, watch time, revenue, reviews or awards.

So nothing in it can tell you whether a title **succeeded**. Every target in the project is a labelled **proxy**, about what's in the catalogue and when Netflix added it, never about how well a title did. I wrote that at the top of the README, before any results.

## Leakage: when the model gets the answer for free

Several models looked excellent at first. Most of them were cheating.

- **Movie or TV show?** Duration gives it away: movies are in minutes, shows are in seasons. So does any genre starting with "TV". After banning those, the remaining genre labels ("Movies", "Documentaries") still separated the two almost perfectly. So that model uses **titles only**, and the app builds its input the same way, so the banned signal can't come back at prediction time.
- **How long before Netflix added a title?** That target is the year added minus the release year. Leaving "year added" in the inputs hands the model half the answer, so every column derived from the date added is banned from those models.

Tests check every ban, so they can't be quietly undone.

## Too many "findings"

With 8,790 rows, almost any difference is statistically significant, and that doesn't make it interesting. So the insight engine tests every comparison and then:

- uses the right test for skewed data,
- requires a minimum **effect size**, not just a small p-value,
- corrects for running many tests at once (Benjamini–Hochberg),
- and skips comparisons that are true by definition.

The latest run tested **86 candidate findings, and 27 survived**. Generated text is also checked for causal words like "drives" or "causes", and the build fails if one appears, because metadata can't show cause.

## Smaller honest choices

- **No invented columns.** My file had no cast or description columns, so I didn't fake them. A prominence index that used them is now weaker, and it says so.
- **Baselines are always reported.** The monthly forecast must show a "same month last year" baseline, even when the baseline wins.
- **Reproducible on a laptop.** I cut the hyperparameter search from 30 tries to 8, because the full search didn't finish in the 15-minute budget, and a pipeline nobody can rerun isn't much use.
- **A heuristic for "Netflix original" is checked by hand**: it agreed with my labels on 20 of 24 titles it found. That's recorded as a spot-check, not as accuracy.

## What I learned

- **Start with what the data can't tell you.**
- **A near-perfect score is a warning, not a result.**
- **Statistical significance isn't the same as importance.**
