---
title: A RAG system that has to cite its sources, or the build fails
description: How I built "Ask My Docs" with hybrid search, re-ranking and enforced citations, and a CI check that blocks changes that make answers less faithful.
date: 2026-12-04
tags: rag, llm, python, search
---

[Ask My Docs](https://github.com/ThevinduFernando2003/Ask-My-Docs-RAG) answers questions about a set of documents and cites the passage behind every claim. I built it to understand retrieval-augmented generation (RAG) properly, so I wrote each step myself instead of using a framework like LangChain or LlamaIndex.

## Two kinds of search, combined

There are two common ways to find relevant passages:

- **Dense search** compares meaning. It finds "refund policy" when you ask "can I get my money back?"
- **Keyword search (BM25)** matches exact terms. It finds "error E4012" when meaning-based search drifts to errors in general.

Each misses what the other catches, so the system runs **both** and merges the results with **Reciprocal Rank Fusion**, which combines the two ranked lists by position rather than by score. Scores from the two methods aren't comparable, but positions are.

Qdrant stores both kinds of vector in one database, so there's no separate search server to run.

## Re-ranking

Fast search is good at finding candidates, and less good at ordering them. A **cross-encoder** reads the question and each candidate passage together and scores how well they match. It's slower, so it only re-orders the top results.

## Citations are enforced

The prompt requires every factual sentence to end with a citation such as `[Doc 2]`. Then the code checks the answer instead of trusting it:

- a citation pointing to a passage the model wasn't given is reported as invalid, and logged,
- a long sentence with no citation raises an "uncited claims" warning,
- and if nothing relevant was retrieved, the service refuses to answer rather than guessing.

## Quality is checked in CI

This is the part I'm proudest of. A change to chunking, prompts or retrieval can quietly make answers worse, and nobody notices until a user does.

So every pull request runs an evaluation with **Ragas** on a fixed set of sample documents and questions, and the CI check **fails if a score drops below its bar**: faithfulness (how well answers stick to their sources) must stay at 0.85 or above, and context precision and recall at 0.75. A change that makes answers less faithful can't merge.

## Small things that mattered

- **Chunking by tokens, with overlap,** so the limits match what the models actually count.
- **Unit tests for each step,** especially the fusion maths, which is easy to get subtly wrong.
- **Lazy connections** to the search clients, and a local Qdrant setup that works on Windows too.

## What I learned

- **Hybrid search is worth the extra step.**
- **Write the evaluation into CI,** or it stops being run.
- **Building without a framework** shows you exactly what the frameworks hide.
