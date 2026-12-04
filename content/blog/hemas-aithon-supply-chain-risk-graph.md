---
title: Predicting supply-chain disruptions with a graph neural network at Hemas AITHON
description: My team reached the Top 30 at Hemas AITHON 2026 with HemasSCRG, a graph model that predicts how a disruption spreads through a supply chain.
date: 2026-12-04
tags: machine learning, graph neural networks, python, hackathon
cover: /images/projects/hemas-scrg.jpg
---

At Hemas AITHON 2026, my team Dream4 built **HemasSCRG**, a supply-chain risk system for Atlas Axillia, part of Hemas. We reached the **Top 30**.

## A supply chain is a graph

A late supplier isn't one problem. It delays a product, which empties a warehouse, which leaves a distributor short, which leaves shop shelves empty. Looking at each part separately misses that chain reaction.

So HemasSCRG models the supply chain as a **graph** with six kinds of node (suppliers, products, warehouses, distributors, retailers and external events like floods or strikes) and the links between them: produces, stored at, dispatches to, delivers to, and impacts.

A **graph neural network** learns from that structure. Each node's risk score depends on its own data, such as a supplier's late-delivery rate, and on its neighbours'. That's how a problem at one supplier shows up as risk at the shops it eventually reaches.

## What it does

1. **A live risk map** of the network, with nodes coloured green, amber or red.
2. **A what-if simulator**: pick any node, disrupt it, and see the effect spread downstream.
3. **A 28-day risk forecast** with alert thresholds.

The data is synthetic: a generator creates 10,000 transactions across 40 suppliers, 120 products, 8 warehouses, 25 distributors and 200 retailers. Training takes about two minutes on a laptop CPU.

## My contribution

My main commit brought the code in line with what we had promised in the AITHON proposal:

- **Business units:** every entity got a business-unit field (Atlas Axillia, Hemas Pharmaceuticals, Hemas Consumer Brands), and a filter in the dashboard drives every view from it.
- **Missing links:** external events could only affect suppliers. I added links from events to **warehouses** too, since a flood hits a warehouse directly, with a fallback when the data file has none.
- **Forecast view:** current versus forecast network health side by side.
- **Installing on Python 3.13:** several pinned packages had no ready-made builds for Python 3.13 and tried to compile from source. I removed two that the model didn't need and relaxed the other version pins so everything installs cleanly.
- **Windows consoles:** the training script printed emoji and box-drawing characters, which crash some Windows terminals.

I also wrote a full workflow guide for the team.

## What I learned

- **Relationships are data.** A graph model captures what a spreadsheet of separate suppliers can't.
- **Match the build to the pitch.** What the judges read and what they see should be the same thing.
- **Installation is part of the product.** A demo that won't install on the judges' laptop doesn't exist.

The code is on [GitHub](https://github.com/TeamDream4/Hemas_Project).
