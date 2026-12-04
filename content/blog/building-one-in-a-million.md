---
title: "One in a Million: handing out unique numbers to strangers, without a single lock"
description: A tiny web app with one rule — every visitor gets the next number, until all 1,000,000 are gone — and the concurrency problem hiding behind it.
date: 2026-12-04
tags: nextjs, redis, concurrency, typescript
cover: /images/projects/one-in-a-million.jpg
---

[One in a Million](https://one-in-a-million-nine.vercel.app) has one rule. Open the page and you get the next number. Refresh while nobody else has taken one, and you keep yours. Once 1,000,000 numbers are gone, that's it.

It sounds like a weekend toy. It's actually a hard distributed-systems problem in disguise, and that's why I built it.

## The rules that make it hard

- **No two visitors can ever hold the same number.**
- **Number 1,000,001 can never be issued**, even if thousands of people arrive in the same second.
- **It runs on serverless functions.** Vercel starts many copies of the code at once, and none of them share memory.

That last rule kills every easy answer. A counter in a variable lives in one function instance, and the next request may land on a different one. A file doesn't survive between invocations. So all state has to live in one shared place: **Redis** (Upstash).

## Why not a lock?

The obvious design is: take a lock, read the counter, add one, save it, release the lock. Locks bring their own problems. A function that crashes while holding the lock blocks everyone, so you need timeouts, and timeouts bring their own race conditions.

Redis offers something better: it runs commands, and whole **Lua scripts**, one at a time on a single thread. While a script runs, nothing else can interleave. So I put the whole decision into one script:

```lua
local cur = tonumber(redis.call('GET', KEYS[1]) or '0')
local owner = redis.call('GET', KEYS[2])
if cur > 0 and owner == ARGV[1] then
  return {cur, 0}            -- still the latest holder: same number
end
if cur >= tonumber(ARGV[2]) then
  return {-1, 0}             -- sold out
end
local n = redis.call('INCR', KEYS[1])
redis.call('SET', KEYS[2], ARGV[1])
return {n, 1}                -- newly issued
```

Every allocation is now one indivisible step, and all allocations form a single order:

- **Uniqueness:** a number is only ever created by `INCR`, and no two `INCR`s return the same value.
- **The ceiling:** the sold-out check and the `INCR` run in the same atomic step, so nothing can sneak past 1,000,000. The limit is also clamped in code, so a bad environment variable can't raise it.
- **No deadlocks:** nobody ever waits on anybody. Requests queue in Redis, and Redis always makes progress.

And if Redis is unreachable, the API returns an error. It never guesses a number.

## Proving it, not promising it

Reasoning about concurrency is easy to get wrong, so I tested it the hard way. The project has 128 unit and integration tests that run against a real Redis, plus an HTTP stress test that sends 50, then 500, then **5,000 simultaneous visitors**, and finally a race for the last 100 numbers. It checks that every number is unique and nothing goes past the limit. All of it runs in CI on every push.

## Bots were eating my numbers

A number is a scarce resource, so I didn't want link previews and crawlers taking them. The page is a static shell, and only the browser asks for a number, so a WhatsApp preview never allocates one.

That created a new bug. Google renders JavaScript, so Googlebot asked for a number, got refused, and **indexed my "No number yet" error screen** as the page's content. The fix: detect crawlers in the browser and show them a description of the site instead, without sending any request.

## The fun part

The serious engineering is invisible, so the visible part had to be fun:

- the page flips between dark and light every time your number is **prime**,
- milestones get celebrations: star bursts, confetti, fireworks every 10,000, a golden "legendary" tier every 100,000, and a finale for number 1,000,000,
- and you can fling your number around the screen and watch it bounce.

All of it respects reduced-motion settings and works with a screen reader.

## What I learned

- **Move the decision to where the data lives.** One atomic script beats any amount of careful locking in application code.
- **A stress test is worth more than an argument.** I believed the design was correct; the 5,000-visitor test is why I'm sure.
- **Bots are users too,** and the ones you forget about will index your error page.

Take a number at [one-in-a-million-nine.vercel.app](https://one-in-a-million-nine.vercel.app). The code is on [GitHub](https://github.com/ThevinduFernando2003/one-in-a-million).
