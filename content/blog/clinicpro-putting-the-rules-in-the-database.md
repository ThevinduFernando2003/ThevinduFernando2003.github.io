---
title: "ClinicPro: putting the rules in the database"
description: A multi-branch clinic system from our Semester 3 database project, and what I added afterwards to make it safer to run.
date: 2026-12-04
tags: mysql, nodejs, databases, testing
---

ClinicPro is a clinic management system for several branches: patient registration, doctor schedules, appointments, treatments, invoices, payments and insurance claims, with separate portals for admins, receptionists, doctors and branch managers.

It started as our team's Semester 3 database (DBMS) project. Months later, I went back to it and made it safer to run in public. This post covers both.

## Rules that the database enforces

The main lesson of a database course is that some rules are too important to leave to the application. If the app forgets a check, the database should still refuse the bad data. ClinicPro's MySQL schema has 17 tables, 10 triggers, a stored procedure and 5 reporting views, and the triggers carry the important rules:

- **no overlapping appointments** for a doctor in the same 30-minute window,
- **a doctor with future appointments can't be deleted,**
- **a payment can't exceed the invoice,** and paying updates the invoice's status,
- a patient's date of birth must be valid,
- and treatments, specialties and insurers still in use can't be deleted.

A stored procedure builds an invoice from the treatments given, applies a default consultation fee when there were none, and applies the patient's insurance coverage.

Putting this in the database means every client, whether the receptionist's screen, an admin script or a future mobile app, gets the same rules for free.

## Making it safe to run in public

The live version runs on Firebase Hosting and Railway, which means anyone can reach the login page. So I added the things a public app needs:

- **A health check** that reports whether the API and database are reachable.
- **Login rate limiting**, so someone can't try thousands of passwords. Too many attempts get an HTTP 429.
- **A CORS allow-list**, so only the real frontend can call the API from a browser.
- **A patient portal** where patients can book and see their own appointments.

I moved the billing, slot, rate-limit and CORS logic into small helper modules, so each could be tested on its own, and added a Jest and Supertest suite covering them, the security checks and the health endpoint.

## What I learned

- **Constraints in the database outlive the code around them.**
- **"It works" and "it's safe on the internet" are different milestones.**
- **Make logic testable by moving it out of route handlers.**

The code is on [GitHub](https://github.com/ThevinduFernando2003/Hospital-Management-System), and the live app is at [clinicpr0.web.app](https://clinicpr0.web.app).
