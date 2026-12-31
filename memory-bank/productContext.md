# Product context — Thika (ثقة)

## Users
- Visitor: searches and reads without an account.
- Customer: rates and comments after phone verification.
- Shop owner: sees feedback, replies, marks problems as resolved.
- Admin: approves shops, moderates reports, manages hashtags.

## Core flows
1. Scan QR → shop page → tap a level → pick hashtags → optional comment → submit.
2. First submit only: name + phone → SMS code → rating is saved. No password; long-lived session.
3. Search by name, category, city → ranked list.

## Rating model (numbers + hashtags)
| Level (Arabic) | Stored score | Display band |
|---|---|---|
| سيئ (bad) | 2 | 1–3 |
| وسط (medium) | 5 | 4–6 |
| ممتاز (very good) | 8 | 7–9 |
| أسطوري (legendary) | 10 | 10 |

- Preset hashtags, e.g. `#نظيف` `#تعامل_لطيف` `#غالي` `#بطيء`.
- Shop page shows level label, top hashtags and the 1–10 average; average is rounded to the nearest whole number to pick the label.
- Unlimited comments within rate limits, but only the customer's latest score per shop counts.

## 24-hour resolution rule
- A "bad" rating is private (author, owner, admin) for 24 hours and does not affect the score.
- Owner contacts the customer via in-app reply and marks it resolved.
- Only the customer can confirm. Confirmed → rating deleted.
- Not confirmed within 24 hours → published and counted. A scheduled job handles this.

## Ranking
Bayesian average: `(C×m + sum of scores) / (C + n)`, where `m` = global average, `C` = 10, `n` = counted ratings.

## Anti-abuse
- One account per phone number; phone numbers are never shown.
- SMS code: 6 digits, 5-minute expiry, 3 requests per hour, 5 attempts.
- Max 5 comments per customer per shop per day. Report button; admin can hide content.
- Owners cannot rate their own shop.

## Validation landing page
The existing landing page (`index.html`) tests two open product questions live:
- Preferred rating display: numbers (`style:numbers`), hashtags (`style:tags`), or both (`style:both`).
- Idea approval: `idea:yes` / `idea:no`.

These votes are for idea validation only and are separate from the product's rating model.
