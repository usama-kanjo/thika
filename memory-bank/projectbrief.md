# Project brief — Thika (ثقة)

## Purpose
Let people in Syria check a shop's reputation before entering it, and let customers rate shops honestly by scanning a QR code in under a minute.

Tagline: "ثقة: اعرف المحل قبل ما تدخله" (Thika: know the shop before you enter).

## Scope
- MVP is free of charge.
- In scope: search and read shops without an account; rate and comment after phone verification; owner replies/resolution flow; admin moderation; QR codes; Bayesian ranking.
- Out of scope: payments, ads, native apps, photos.

## Success metrics
- Active shops
- Ratings per week
- Scan-to-rating completion rate
- Share of bad ratings resolved

## Current state
- Validation phase: Arabic RTL landing page (`index.html`) collecting votes on (a) preferred rating display: numbers / hashtags / both, (b) whether the idea is liked.
- `server.js`: 20-line Node HTTP server writing tallies to `votes.json` on port 3000.
- Full product is specified in `Docs/PRD-thika.md`; implementation has not started.
- Repo has no `package.json`, no tests, no Docker, no README; git has no commits yet.

## Status
Documentation baseline (this memory bank + `AGENTS.md`) created. See `progress.md` for the build roadmap.
