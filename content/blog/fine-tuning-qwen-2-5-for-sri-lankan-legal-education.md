---
title: Fine-tuning Qwen 2.5 for Sri Lankan legal education (and why I didn't ship it)
description: I built a dataset from Sri Lankan statutes, trained a LoRA adapter on a free Colab T4, and wrote a gate it had to pass. It failed. Here is everything I learned.
date: 2026-12-04
order: 1
tags: machine learning, llm, python, fine-tuning
cover: /images/projects/learnmate-ai.jpg
---

LearnMate AI is our Semester 5 group project at the University of Moratuwa: a study assistant for Sri Lankan law students. You upload lecture notes or a statute, ask questions, and get answers that cite the page they came from. It also writes summaries, key points and MCQs.

The team split the work into tracks. Mine was the model: take an open model, teach it Sri Lankan law, and prove it was good enough to put in front of students.

This post is about how I did that, everything that broke, and why the adapter I trained is **not** in the app today.

## The plan: a pipeline, not a notebook

It is easy to fine-tune a model in one notebook and call it done. I wanted every number to be traceable, so I split the work into five stages, each in its own folder:

1. **Dataset pipeline**: PDF → clean text → chunks → question-answer pairs → splits
2. **Fine-tuning**: a Colab notebook that trains a LoRA adapter on Qwen 2.5
3. **Testing and versioning**: evaluate the adapter and record pass or fail in a registry
4. **Docs**: model card, training log, dataset lineage
5. **MLOps**: how a passing model would be promoted, monitored and rolled back

One rule held it together: the live app never learns how a model was trained. It only reads a pointer to the current live model. If no adapter passes, the pointer stays on the stock model, and if the adapter is down, the app falls back to a general API. Nothing in the request path depends on my experiments.

## Choosing the model: what fits a free GPU

The budget was close to zero, so the model had to train on a free Colab **T4** with 15 GB of memory. That settled most of it:

- **Qwen 2.5 1.5B Instruct** as the base. Small enough to train in reasonable time, and good at following instructions.
- **QLoRA**: load the base model in 4-bit and train only small LoRA adapter matrices (rank 16, alpha 32, on all seven attention and MLP projections). The base weights never change.

## Building the dataset

Sri Lanka has no ready-made legal Q&A dataset, so I had to make one.

I gathered 21 official, free legal documents: Acts, codes and constitutional amendments across 11 subjects. I removed one, an 1891 American law dictionary, which isn't Sri Lankan law and, at 11 MB, would have dominated the corpus.

**Stage 1** parses each PDF and splits it into section-sized chunks, so a chunk is one provision rather than an arbitrary 500-character window. 19 of 21 documents parsed. The other two were scans with no text layer. Rather than OCR them, I found text versions online, and I'll add them in a later version.

**Stage 2** uses `gpt-4o-mini` to write two question-answer pairs per chunk, grounded in that chunk only. Every pair keeps the ID of the chunk and document it came from, so any answer can be traced back to its source text.

Before running Stage 2 on the whole corpus, I tested it on six fake one-page "statutes" with mock pairs, to prove the pipeline worked end to end without spending money on API calls.

### Bug 1: the generator invented section numbers

Before the full run, I had a mandatory checkpoint: generate 40 pairs and read every one by hand.

**15 of the 40 (38%) cited a section, article or chapter number that didn't appear in their excerpt.** Twelve of them were summaries.

I found two causes:

- **Chunks that start mid-provision.** A continuation chunk doesn't repeat its section number, so 24% of chunks had none. The model filled the gap from memory. An excerpt starting *"Previous or subsequent conduct. (2) The conduct of any party…"* became *"Section 2 states that…"*: it read a subsection marker as a section.
- **Tables of contents treated as law.** A table-of-contents chunk listing *"JUDICIAL SERVICE COMMISSION 111D … 111E …"* produced a detailed answer about a different commission under different articles, a topic the excerpt never mentioned.

If I had trained on those pairs, I would have taught the model to invent citations, which is exactly what the evaluation gate was designed to reject. So I fixed it at the source:

- drop table-of-contents chunks,
- carry the parent section number onto continuation chunks, and mark it as inherited,
- tell the generator which provision it is reading, or that the number is unknown and must not be stated,
- and reject any pair that cites a number not in its excerpt, during generation.

On the same sample, ungrounded citations went from 38% to 0% by the validator. The answers stayed substantive: where a number wasn't visible, they now said "this provision".

I also wrote tests for the validator itself. My first version accepted any digits followed by a full stop, which whitelists almost every number in legal text: it flagged 1 bad pair out of 40 when I had found 15 by hand. Six hand-classified cases now pin its behaviour, including three that **must pass**, so it can't drift into rejecting everything either.

The full run produced **1,280 chunks and 2,534 pairs**. The validator rejected 26 (1%).

### Bug 2: splitting by document left subjects with no training data

The textbook way to test generalisation is to put whole documents in separate train, validation and test splits, so the model is tested on statutes it has never seen.

On this corpus, that didn't work. With 19 documents of very different sizes (the Criminal Procedure Code alone produced 312 chunks), and most subjects having only one document, a subject has to land entirely in one split. Family law and property law ended up with **zero training pairs**.

So I grouped by chapter instead: 189 units instead of 19, assigned subject by subject, so every subject reaches train, validation and test. The cost is that chapters of one statute can appear in both training and test, which makes the test easier.

To keep myself honest, I added a second, strict test set: four whole documents never seen in training at all, and I gave the two scores different names so they can never be read as one number. Family law had only two documents, so it has no strict test yet. I recorded that rather than letting it pass silently.

## Training on a free T4

The first runs didn't train at all. They crashed:

- **Library version drift.** Force-reinstalling pinned packages on Colab broke NumPy, torchvision and Pillow. The fix was to stop touching the libraries Colab already provides, and add a cell that checks every version after a restart.
- **bfloat16 leaking into the adapter.** Qwen ships in bfloat16. The T4 has no bfloat16 tensor cores, so training uses fp16 with a gradient scaler, and that scaler can't unscale bfloat16 gradients. Training crashed with `not implemented for 'BFloat16'`. The model's own dtype was leaking into the new LoRA layers because I hadn't passed the dtype explicitly.
- **My fix was backwards.** I then forced the trainable weights to float16, and got `Attempting to unscale FP16 gradients`. The fp16 recipe keeps trainable weights in **float32** and only does the maths in fp16. Lesson learned twice.
- **A stale kernel.** Even after the fix, Colab kept the old model in memory if you re-ran only the training cell. So the training cell now checks and fixes the dtypes itself, right before `trainer.train()`.

I also sized the notebook to the data. The sequence length was 1,024 tokens when no example was longer than about 430, so every batch was over twice as big as it needed to be. And evaluation was set to every 25 steps on a smoke run that only had about six, so it never ran once.

The real run used the full dataset: **597 steps in 93.7 minutes, peaking at 3.4 GB of the T4's 14.6 GB.** Training loss fell to 1.04 while validation loss rose to 1.25, a sign of mild overfitting at three epochs.

## The gate

Before training anything, I wrote down what "good enough" meant:

| Check | Bar |
| --- | --- |
| Accuracy | at least 0.70 |
| Groundedness | at least 0.85 |
| Hallucination rate | at most 0.15 |
| Latency (p95) | at most 8 seconds |
| Fallback | must beat `gpt-4o-mini` |

Writing the gate first matters. If you decide what counts as good after you see the results, you will always find a reason to ship.

## The result: it failed

| | Chapter test | Strict test | Bar |
| --- | --- | --- | --- |
| Accuracy (LLM judge) | 0.557 | 0.621 | ≥ 0.70 ✗ |
| Groundedness | 0.877 | 0.921 | ≥ 0.85 ✓ |
| Hallucination rate | 0.123 | 0.079 | ≤ 0.15 ✓ |
| Latency p95 | 16.4 s | 14.9 s | ≤ 8 s ✗ |
| `gpt-4o-mini` accuracy | 0.871 | 0.918 | must beat ✗ |

The adapter stays grounded: it mostly says what its excerpt says. But it is **not accurate enough**, and a general model scored far higher. The latency failure is partly unfair, since it was measured on a T4 with a 4-bit model, not on serving hardware, so I recorded that alongside it.

Two of these numbers changed during evaluation:

- My first groundedness score was 0.50, a fail. The problem was my evaluation regex, not the model. Rescoring with the same citation checker from Stage 2 gave 0.88.
- My first accuracy metric, token overlap (token F1), said the model passed 0.70. A stricter LLM judge said 0.56. Token overlap rewards answers that use the right words, even when they are wrong.

Both times, a single measurement would have given me the wrong answer. Both times, the number I wanted to believe was the wrong one.

So the candidate was **not promoted**. The app runs the stock Qwen 2.5 3B model, with a Llama 3.2 3B model grading its answers, and retrieval grounding every reply in the student's own documents.

## What I learned

- **Read the data before you spend money on it.** A 40-pair hand review caught a 38% citation problem that no metric would have flagged.
- **Write the gate first.** Then the result is the result.
- **A failed model is still a result.** I know exactly why this adapter isn't good enough, and what to try next.
- **Keep experiments out of the request path.** Because the app only reads a pointer, a failed model cost the students nothing.
- **Name your metrics precisely.** "Accuracy" on a split that leaks chapters isn't the same number as accuracy on unseen documents.

The code, dataset pipeline and training log are in the [LearnMateAI repository](https://github.com/LearnMateAI/project).
