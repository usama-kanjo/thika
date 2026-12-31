# AGENTS.md — Thika (ثقة)

## Project overview
Thika is an Arabic-language, mobile-first web app (`lang="ar" dir="rtl"`) where people in Syria rate shops, supermarkets and restaurants by scanning a QR code and find trusted places through search.

Current repo state: a single-page validation poll (`index.html` + `server.js`, votes stored in `votes.json`). The intended product is specified in `Docs/PRD-thika.md` and targets Next.js + Express + PostgreSQL. Do not assume the full stack exists yet.

## Source of truth
- Product spec: `Docs/PRD-thika.md` (rating model, 24-hour rule, ranking, anti-abuse, data model, API, task order).
- Working context and decisions: `memory-bank/` (read all files before starting work).
- Open questions live in `memory-bank/activeContext.md`; do not invent answers — record assumptions there.

## Repository map
| Path | Role |
|---|---|
| `index.html` | Arabic RTL landing/validation page (idea vote + rating-style vote) |
| `server.js` | Zero-dependency Node HTTP server: serves `index.html` on `/`, accepts `POST /vote`, persists to `votes.json` |
| `votes.json` | Runtime vote store created by `server.js` — never commit it |
| `Docs/PRD-thika.md` | Product requirements document |
| `Docs/README.ar.md`, `Docs/README.tr.md` | Arabic and Turkish README translations |
| `memory-bank/` | Project brief, product context, architecture, tech context, active context, progress |
| `README.md` | English project README with links to translations, PRD and memory bank |
| `LICENSE` | GNU Affero General Public License v3.0 |
| `.github/workflows/` | GitHub Actions: gitleaks, CodeQL, labeler, release drafter, opencode bot |
| `.github/dependabot.yml` | Weekly GitHub Actions dependency updates (npm entry added after scaffold) |
| `SECURITY.md`, `CODE_OF_CONDUCT.md` | Security reporting policy and community code of conduct |

## Commands
- Run landing server: `node server.js` → http://localhost:3000
- There are currently **no** `package.json`, tests, linter, typechecker, build, or Docker files. If you add tooling, document the exact commands here and in `memory-bank/techContext.md`.
- CI (GitHub Actions, Phase A): `gitleaks` (full history secret scan), `CodeQL` (javascript-typescript, `build-mode: none`), `Labeler`, `Release Drafter`, `opencode` bot. Each runs on push/PR to `master` unless noted. The opencode bot needs the `OPENCODE_API_KEY` repository secret.
- Phase B CI additions (after scaffold): lint + typecheck + test + build workflow, Dependabot npm, Husky hooks, Docker/CD deploy pipeline. Do not add these before the app scaffold exists.

## Working rules
1. Read `Docs/PRD-thika.md` and `memory-bank/activeContext.md` before changing behavior.
2. Update `memory-bank/activeContext.md` and `memory-bank/progress.md` after every meaningful change.
3. Never commit secrets, phone numbers, or OTP codes; `votes.json` and `node_modules/` stay untracked.
4. Do not commit unless the user explicitly asks.
5. Keep the UI Arabic and RTL unless a task says otherwise; keep copy short and phone-friendly.
6. Only use allowed vote targets in `server.js`: `style:numbers`, `style:tags`, `style:both`, `idea:yes`, `idea:no`.
7. New behavior under `Docs/PRD-thika.md` §11 must satisfy its "Done" criterion and have tests once a test runner exists.
8. No comments in code unless requested; no placeholder/unused code.
9. Do not delete or rewrite `index.html`, `server.js`, or `Docs/PRD-thika.md` unless the task requires it; treat the landing page as a throwaway validation artifact.
10. Report verification honestly: say what you ran and what you could not run.
