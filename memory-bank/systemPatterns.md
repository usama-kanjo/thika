# System patterns — Thika (ثقة)

## Target architecture (from PRD §8)
- Frontend: Next.js, RTL (`dir="rtl"`, `lang="ar"`).
- Backend: Express REST API.
- Database: PostgreSQL.
- Infra: Docker Compose, GitHub Actions CI/CD, own server behind Cloudflare Tunnel, daily off-server DB backup.
- SMS behind a provider interface: mock in development; Syriatel/MTN or WhatsApp TBD.

## Data model (PRD §9)
- `users(id, name, phone unique, role)`
- `shops(id, owner_id, name, category, city, qr_slug unique, status)`
- `ratings(id, user_id, shop_id, level, score, comment, state[pending|published|deleted|hidden], created_at, publish_at, resolved_at)`
- `hashtags(id, label)`
- `rating_hashtags(rating_id, hashtag_id)`
- `replies(id, rating_id, user_id, text)`
- `otp_codes(phone, code_hash, expires_at, attempts)`
- `reports(id, rating_id, reason)`

## API surface (PRD §10)
- `POST /auth/otp`, `POST /auth/verify`
- `GET /shops`, `GET /shops/:slug`
- `POST /shops/:slug/ratings`
- `POST /ratings/:id/replies`, `POST /ratings/:id/resolve`, `POST /ratings/:id/confirm`
- `POST /reports`
- Admin: `/admin/shops`

## Rating lifecycle
- New "bad" rating → `pending` (private, not scored), `publish_at = created_at + 24h`.
- Owner reply + resolve; customer confirms → `deleted`.
- No confirmation by `publish_at` → `published` and counted (scheduled job).
- Only latest rating score per `(user, shop)` counts toward averages/ranking.

## Build order (PRD §11)
1. DB: schema, migrations, seed — fresh DB builds with one command.
2. Auth: OTP and sessions — limits in §7 tested.
3. Ratings API: §4–§7 — tests cover confirm, expiry, latest-score and ranking.
4. Frontend: shop, rating, search pages — rating takes under 30 seconds on a phone.
5. Owner/admin: replies, approval, QR generation.
6. DevOps: Docker, CI, deploy, backup.

## Existing validation slice (current code)
- `server.js`: Node `http` server, no dependencies.
  - `GET /` (or `/?...`) → streams `index.html`.
  - `POST /vote` → body must be one of `style:numbers`, `style:tags`, `style:both`, `idea:yes`, `idea:no`; increments tally in `votes.json`.
  - Anything else → 404; invalid vote → 400.
- `index.html`: single page, inline CSS/JS, Arabic RTL; `localStorage` locks a question after voting; votes recorded via `fetch('/vote')`.
- Known limitations (acceptable for a throwaway validation poll): crashes on corrupt `votes.json`, non-atomic writes, no rate limiting/security headers, hard-coded port 3000, client-side-only duplicate vote prevention.
