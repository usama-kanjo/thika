# Tech context — Thika (ثقة)

## Current stack
- `index.html`: vanilla HTML/CSS/JS, inline, no build step.
- `server.js`: Node.js built-ins only (`http`, `fs`, `path`); CommonJS.
- Runtime requirement: Node.js (version not pinned; no `.nvmrc`).
- Run: `node server.js` → http://localhost:3000.
- Persistence: `votes.json` next to `server.js`, written synchronously on each vote.

## Target stack (PRD §8)
- Next.js frontend (RTL).
- Express REST API.
- PostgreSQL.
- Docker Compose; GitHub Actions CI/CD; own server behind Cloudflare Tunnel; daily off-server DB backup.
- SMS provider abstraction: mock in dev; production provider undecided (Syriatel/MTN or WhatsApp).

## Gaps / not yet present
- No `package.json`, lockfile, `.gitignore`, README, Dockerfile, docker-compose, CI workflow, tests, linter, or typechecker.
- `votes.json` is runtime data and must be gitignored once `.gitignore` is added.
- No environment/config handling; port 3000 is hard-coded.

## Tooling conventions to adopt when setup begins
- Pin Node version; add scripts for test/lint/typecheck and document them in `AGENTS.md`.
- Keep secrets in environment variables (`.env` untracked; commit `.env.example`).
- OTP codes stored hashed; phone numbers never logged or exposed.
