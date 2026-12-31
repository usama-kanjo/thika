# Progress — Thika (ثقة)

## Done
- `Docs/PRD-thika.md`: product spec covering rating model, 24-hour rule, ranking, anti-abuse, tech stack, data model, API, build order, MVP scope, success metrics.
- Validation landing: `index.html` (Arabic RTL, style + idea poll) and `server.js` (`POST /vote`, `votes.json`).
- Documentation baseline: `AGENTS.md`, `memory-bank/` (6 files).
- `README.md` (English) with linked Arabic (`Docs/README.ar.md`) and Turkish (`Docs/README.tr.md`) versions; `LICENSE` (AGPL-3.0).
- CI Phase A: gitleaks, CodeQL, labeler, release drafter, opencode bot workflows; Dependabot (`github-actions`); issue templates; `SECURITY.md`; `CODE_OF_CONDUCT.md`.

## Roadmap (PRD §11) and completion criteria
| # | Task | Done when | Status |
|---|---|---|---|
| 1 | DB | Fresh database builds with one command (schema, migrations, seed) | Not started |
| 2 | Auth | OTP and sessions; limits in §7 tested | Not started |
| 3 | Ratings API | §4–§7 implemented; tests cover confirm, expiry, latest-score, ranking | Not started |
| 4 | Frontend | Shop, rating, search pages; rating takes under 30 seconds on a phone | Not started |
| 5 | Owner/admin | Replies, shop approval, QR generation | Not started |
| 6 | DevOps | Docker, CI, deploy, backup | Not started |
| — | Repo hygiene | `.gitignore` (votes.json, node_modules, .env), README | Not started |

## Verification status
- No test, lint, typecheck, or build commands exist yet.
- Validation server smoke check: `node server.js` then open http://localhost:3000 (not yet run as part of documentation baseline).
- Git: no commits yet.
