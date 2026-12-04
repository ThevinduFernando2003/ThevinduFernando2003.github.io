---
title: "Payments you can trust: what two MERN apps taught me about Stripe"
description: I built a food-ordering platform and a hotel-booking site on the same stack. The hardest part of both was deciding what counts as "paid".
date: 2026-12-04
tags: javascript, react, nodejs, stripe
---

In August 2026 I built two full-stack apps on the MERN stack (MongoDB, Express, React and Node): [FoodOrder](https://github.com/ThevinduFernando2003/FoodOrder-Food-ordering-Platform), a food-ordering platform, and [BookMyHotel](https://github.com/ThevinduFernando2003/BookMyHotel-Hotel-Booking-System), a hotel-booking site. Both take real payments through Stripe.

I wrote down every decision and every bug as I went. Reading them back, most of the interesting ones are about one question: **when is an order actually paid?**

## Don't trust the redirect

After paying, Stripe sends the customer back to your site's success page. It's tempting to mark the order paid when that page loads. Don't: anyone can type that URL into their browser.

So in FoodOrder, creating a checkout session saves the order as **placed**. It becomes **paid** only when Stripe calls the server's webhook, and only after the server verifies Stripe's signature on that call. The success page just shows the order's status.

Two practical problems came with that:

- **Stripe can't call `localhost`.** In development, the Stripe CLI forwards webhooks to your machine.
- **Errors aren't always Stripe's.** My error handler read `error.raw.message`, which only exists on Stripe errors. When something else failed, the error handler itself crashed. It now falls back to the plain message.

## Who owns this restaurant?

FoodOrder has no "manager" role. A user is a restaurant's manager if the restaurant's `user` field holds their ID. That's simpler than a role system, but it makes ownership checks easy to get wrong.

My first version compared `restaurant.user._id` with the logged-in user. But `restaurant.user` is a bare ID unless you explicitly load the user, so `_id` was undefined. The fix compares the IDs as strings, and non-owners get a 403. It's a quiet bug: nothing crashes, and the check just doesn't do its job.

## Deploys break in the same three places

Both apps worked locally and broke on first deploy, and for the same reasons:

- **CORS:** the backend's allowed origin has to match the deployed frontend exactly, including the trailing slash.
- **Authentication settings:** in FoodOrder, Auth0's audience and issuer had to match across local settings, production settings and the Auth0 dashboard.
- **Cookies across sites:** BookMyHotel's frontend is on Vercel and its API on Render, so the login cookie needs `sameSite: none` in production.

## BookMyHotel: the risks I wrote down

BookMyHotel adds owner listings with images, reviews (one per user, enforced by a unique index), and refunds when a booking is cancelled. I also recorded what it **doesn't** handle yet, because a list of known risks is more useful than pretending there are none:

- it has no room calendar, so overlapping bookings are possible,
- if a Stripe refund fails, the booking stays confirmed and the API returns an error,
- and the free hosting tier sleeps, so the first request after a while is slow.

Smaller fixes along the way came from new major versions: Mongoose 9 changed how save hooks work, Express 5 changed the catch-all route syntax, and the newest TypeScript conflicted with the test runner, so I pinned TypeScript 5.7.

## What I learned

- **The server decides what's paid, and only on a verified signal.**
- **Write down decisions and bugs as you go.** It's how this post got written.
- **Known risks belong in the docs.**
