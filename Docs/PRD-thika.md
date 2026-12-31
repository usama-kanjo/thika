# PRD: Thika (ثقة)
## 1. Goal
An Arabic-language, mobile-first web app where people in Syria rate shops, supermarkets and restaurants by scanning a QR code, and find trusted places through search.

## 2. Users
- Visitor: searches and reads without an account.
- Customer: rates and comments after phone verification.
- Shop owner: sees feedback, replies, marks problems as resolved.
- Admin: approves shops, moderates reports, manages hashtags.

## 3. Core flows
1. Scan QR → shop page → tap a level → pick hashtags → optional comment → submit.
2. First submit only: name + phone → SMS code → rating is saved. No password; long-lived session.
3. Search by name, category, city → ranked list.

## 4. Rating model (numbers + hashtags)
| Level (Arabic) | Stored score | Display band |
|---|---|---|
| سيئ (bad) | 2 | 1–3 |
| وسط (medium) | 5 | 4–6 |
| ممتاز (very good) | 8 | 7–9 |
| أسطوري (legendary) | 10 | 10 |

- Preset hashtags, e.g. #نظيف #تعامل_لطيف #غالي #بطيء.
- Shop page shows level label, top hashtags and the 1–10 average. Averages are rounded to the nearest whole number to pick the label.
- Unlimited comments within rate limits, but only the customer's latest score per shop counts.

## 5. 24-hour resolution rule
- A "bad" rating is private (author, owner, admin) for 24 hours and does not affect the score.
- Owner contacts the customer through an in-app reply and marks it resolved.
- Only the customer can confirm. Confirmed → rating deleted.
- Not confirmed within 24 hours → published and counted. A scheduled job handles this.

## 6. Ranking
Sort by a Bayesian average: (C×m + sum of scores) / (C + n), where m = global average, C = 10, n = counted ratings. This stops one 10 from topping the list.

## 7. Anti-abuse
- One account per phone number; phone numbers are never shown.
- SMS code: 6 digits, 5-minute expiry, 3 requests per hour, 5 attempts.
- Max 5 comments per customer per shop per day. Report button; admin can hide content.
- Owners cannot rate their own shop.

## 8. Tech
- Frontend: Next.js (RTL, `lang="ar"`). Backend: Express REST API. DB: PostgreSQL.
- Docker Compose, CI/CD with GitHub Actions, deployed to own server behind Cloudflare Tunnel. Daily off-server DB backup.
- SMS behind a provider interface: mock in development; Syriatel/MTN or WhatsApp to be decided.

## 9. Data model
users(id, name, phone unique, role) · shops(id, owner_id, name, category, city, qr_slug unique, status) · ratings(id, user_id, shop_id, level, score, comment, state[pending|published|deleted|hidden], created_at, publish_at, resolved_at) · hashtags(id, label) · rating_hashtags(rating_id, hashtag_id) · replies(id, rating_id, user_id, text) · otp_codes(phone, code_hash, expires_at, attempts) · reports(id, rating_id, reason)

## 10. API
POST /auth/otp, POST /auth/verify, GET /shops, GET /shops/:slug, POST /shops/:slug/ratings, POST /ratings/:id/replies, POST /ratings/:id/resolve, POST /ratings/:id/confirm, POST /reports, admin /admin/shops

## 11. Sub-agent tasks (in order)
1. **DB**: schema, migrations, seed. Done: fresh database builds with one command.
2. **Auth**: OTP and sessions. Done: limits in §7 tested.
3. **Ratings API**: §4–§7. Done: tests cover confirm, expiry, latest-score and ranking.
4. **Frontend**: shop, rating, search pages. Done: rating takes under 30 seconds on a phone.
5. **Owner/admin**: replies, approval, QR generation.
6. **DevOps**: Docker, CI, deploy, backup.

## 12. MVP scope
In: everything above, free of charge. Out: payments, ads, native apps, photos.

## 13. Success metrics
Active shops, ratings per week, scan-to-rating completion, share of bad ratings resolved.

## Open questions (assumptions to confirm)
- Who adds shops? Assumed: owner requests, admin approves.
- Launch city and categories? Assumed: one city; shops and restaurants.
- SMS provider?
