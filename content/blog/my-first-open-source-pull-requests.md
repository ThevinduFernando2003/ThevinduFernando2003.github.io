---
title: From a one-line pull request to merged fixes in real libraries
description: My first pull request added my name to a list. Three months later I was fixing bugs in a coding agent, a feature-engineering library and the Python holidays package. Here is what I learned in between.
date: 2026-12-04
order: 2
tags: open source, github, python, beginners
---

My first pull request to someone else's repository was one line long. It added my name to a contributors list.

Three months later, I had merged pull requests in a coding agent, a machine-learning feature-engineering library and the most widely used Python holidays package. This post is about the gap between those two points: what I did, what went wrong, and what I wish I'd known at the start.

## Step one: the practice pull request

[first-contributions](https://github.com/firstcontributions/first-contributions) exists so that beginners can practise the whole workflow once on a repository that expects mistakes: fork, clone, branch, edit, commit, push, open a pull request.

I opened [#124263](https://github.com/firstcontributions/first-contributions/pull/124263) on 1 September 2026, and it was merged 14 seconds later by a bot.

It wasn't perfect. Look at the diff and you'll see the line I added starts with `- - ` instead of `- `, a doubled list marker. Nobody reviewed it, because nobody reviews those. And that's the point of the repository: it teaches the mechanics, not the judgement.

The mechanics are the easy part. The hard part is everything a real maintainer cares about, and I only learned that later.

## Finding a real issue

When I went looking for something real, I looked for three things:

- **An issue a maintainer had written or confirmed**, not just someone's suggestion.
- **A bug I could reproduce myself** before writing any code.
- **A project with recent merged pull requests**, which shows that someone is actually reviewing them.

### nanocoder: a bug in a coding agent

[nanocoder](https://github.com/Nano-Collective/nanocoder) is an open coding agent for the terminal. Issue #2450 described a problem with its `git_log` tool: the `count` argument was only capped from above, using `Math.min(args.count || 10, 50)`.

So a `count` of `-1` went straight to `git log -n -1`, which git treats as **no limit**, and the whole history came back in one tool call. For a tool an AI model calls by itself, that's a real problem: one bad argument floods the model's context.

My fix in [#2454](https://github.com/Nano-Collective/nanocoder/pull/2454) turns `count` into a whole number between 1 and 50:

- not a number, not finite, zero or negative → the default of 10
- fractional → rounded down, at least 1
- above 50 → 50

I also added `minimum: 1` to the tool's input schema, so models are told the rule before they call it.

The test was the interesting part. To prove the 50-commit cap, I needed a repository with more than 50 commits, and creating 55 commits one by one is slow. So the test builds them in a single `git fast-import` call.

A maintainer approved it with a note: another open pull request was adding a shared helper, `normalizeMaxResults`, that did almost the same thing. I offered to switch over once that one merged, rather than rewriting mine around unmerged code. When it did, I opened the follow-up, [#2475](https://github.com/Nano-Collective/nanocoder/pull/2475), so all the tools handle limits the same way. Both are merged.

**Lesson: say what you'll do next, then do it.** A follow-up you promised and delivered builds more trust than a perfect first pull request.

### tubular: when GitHub closes your pull request for you

[tubular](https://github.com/azukds/tubular) is a feature-engineering library for pandas and polars. The maintainers were adding speed benchmarks file by file, and I picked up the aggregations and capping files.

The benchmark setup lived on a feature branch that hadn't merged yet, so I targeted that branch. Then it merged, the branch was deleted, and **GitHub automatically closed both of my pull requests**. A closed pull request can't be retargeted or reopened once its base branch is gone.

So I rebased both onto `main` and reopened them as [#806](https://github.com/azukds/tubular/pull/806) and [#807](https://github.com/azukds/tubular/pull/807), with a note explaining what had happened. The first came back approved with "Welcome to tubular 🎉".

While writing the numeric benchmarks, I found that five transformers returned a single expression from `get_transform_exprs()` where every other transformer returned a list. I fixed that in [#809](https://github.com/azukds/tubular/pull/809) and added a test that runs for **every** transformer. Before the fix, it failed for exactly those five.

I also spent a surprising amount of time on changelog conflicts. Several of my pull requests added a line in the same place, so whichever merged second needed a rebase. I started saying so up front in the description, and doing the rebase myself as soon as the other one merged.

**Lesson: make the maintainer's job smaller.** Rebase before they ask, run the checks they would run, and say which ones you ran.

### holidays: when the reviewer is a bot, and when the bot is wrong

[holidays](https://github.com/vacanza/holidays) is a Python library that computes public holidays for hundreds of countries. My first pull request there, [#4286](https://github.com/vacanza/holidays/pull/4286), added Sri Lanka's 2027 holidays from the official government gazette, cross-checked against the Central Bank's list. It's merged.

The Bangladesh one, [#4310](https://github.com/vacanza/holidays/pull/4310), taught me the most. Two AI review bots left comments. One said my 2027 Eid dates were missing days, because the government notice lists Eid al-Fitr on 8–12 March.

I read the notice, which is in Bengali. The extra days are in a separate section of **executive-order leave**, not in the general-holiday list, and the library models Eid the same way for every other year. So I replied with the section and the reasoning, and left the code as it was. Another bot comment asked for a better source: that one was right, and I added the official ministry notice.

The human maintainers had the final say, and both approved.

**Lesson: a review comment is a claim, not an order.** Check it against the source. Fix what's right, and explain clearly, with evidence, when it isn't.

## Not every pull request gets merged

I have pull requests that have been open for days with no review at all, in projects that are quieter than these three. That isn't a judgement on the work. Maintainers are volunteers, and their time is the scarcest resource in open source.

## What I'd tell myself on day one

1. **The practice repository teaches the mechanics, not the job.** Do it once and move on.
2. **Reproduce the bug before writing any code.** Show the before and after in the pull request.
3. **Write the pull request for a tired maintainer.** What was wrong, what changed, how you tested it, what you didn't change.
4. **Add a test that would have caught the bug.**
5. **Follow the project's conventions exactly:** changelogs, commit style, branch targets.
6. **Be patient, and be gracious.** "Thanks, done in 73a1f92" is a complete reply.

Every pull request I mentioned is linked above, so you can read the full conversations.
