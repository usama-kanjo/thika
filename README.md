# Thika (ثقة)

[English](README.md) · [العربية](Docs/README.ar.md) · [Türkçe](Docs/README.tr.md)

> **ثقة: اعرف المحل قبل ما تدخله** — Know the shop before you enter.

Thika is an Arabic-language, mobile-first web app (`lang="ar" dir="rtl"`) where people in Syria rate shops, supermarkets and restaurants by scanning a QR code, and find trusted places through search.

## 🎯 Current status

The repository is in the **idea validation** stage:

- `index.html` + `server.js` serve a small Arabic RTL landing poll (preferred rating display + idea approval).
- The full product is specified in [`Docs/PRD-thika.md`](Docs/PRD-thika.md) and has not been implemented yet.
- Target stack: Next.js (RTL) + Express REST API + PostgreSQL.

## ⚡ Quick start

```bash
node server.js
# open http://localhost:3000
```

Votes are stored in `votes.json` next to `server.js` (runtime data, not committed).

## 🧭 How it works (planned product)

1. Scan a QR code in a shop and open its page.
2. Pick a level — سيئ (2), وسط (5), ممتاز (8), أسطوري (10) — plus preset hashtags and an optional comment.
3. First rating only: name + phone → 6-digit SMS code → long-lived session.
4. A "bad" rating stays private for 24 hours; the owner can reply, and if the customer confirms it was resolved the rating is deleted. Otherwise it is published.
5. Shops are ranked by a Bayesian average, so one 10 does not top the list.

## 🗂️ Repository layout

| Path | Role |
|---|---|
| `index.html` | Arabic RTL landing/validation page |
| `server.js` | Zero-dependency Node HTTP server serving the landing and `POST /vote` |
| `Docs/PRD-thika.md` | Product requirements document |
| `memory-bank/` | Project brief, product context, architecture, tech context, active context, progress |
| `Docs/README.ar.md` | Arabic README |
| `Docs/README.tr.md` | Turkish README |
| `LICENSE` | GNU AGPL v3 |

## 🚀 Roadmap (from PRD §11)

| # | Task | Done when |
|---|---|---|
| 1 | DB | Fresh database builds with one command |
| 2 | Auth | OTP and sessions, rate limits tested |
| 3 | Ratings API | Tests cover confirm, expiry, latest-score and ranking |
| 4 | Frontend | Rating takes under 30 seconds on a phone |
| 5 | Owner/admin | Replies, approval, QR generation |
| 6 | DevOps | Docker, CI, deploy, backup |

## 📚 Project docs

- [`Docs/PRD-thika.md`](Docs/PRD-thika.md) — product requirements, rating model, 24-hour rule, anti-abuse, data model, API, task order.
- [`memory-bank/`](memory-bank/) — working context for contributors and AI agents (start with `activeContext.md`).
- [`AGENTS.md`](AGENTS.md) — working rules and conventions.

## 📄 License

Thika is licensed under the **GNU Affero General Public License v3.0**. See [`LICENSE`](LICENSE).

Under AGPL-3.0, anyone who runs a modified version on a network server must also offer its source code to users of that service.
