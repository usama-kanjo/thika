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

## CI/CD (Phase A — added now, adapted from authInMern)
- `.github/workflows/gitleaks.yml`: push `master`, PR, manual; full git history scan; pinned gitleaks 8.30.1.
- `.github/workflows/codeql.yml`: push/PR `master`, weekly schedule, manual; `javascript-typescript`, `build-mode: none`; uploads to Code Scanning (`security-events: write`).
- `.github/workflows/label.yml` + `.github/labeler.yml`: PR labels `documentation`, `ci`, `landing`.
- `.github/workflows/release-drafter.yml` + `.github/release-drafter.yml`: draft release notes on `master` push.
- `.github/workflows/opencode.yml`: `/oc` or `/opencode` comments run the opencode bot; requires `OPENCODE_API_KEY` secret; model `opencode/big-pickle`.
- `.github/dependabot.yml`: weekly `github-actions` updates; `npm` entry deferred to Phase B.
- `SECURITY.md`, `CODE_OF_CONDUCT.md`, `.github/ISSUE_TEMPLATE/` bug and feature templates.

## Phase B CI/CD (deferred until Next.js/Express/Postgres scaffold exists)
- Root `package.json` (yarn workspaces `client/`, `server/`) with `dev`/`build`/`lint`/`typecheck`/`test`/`validate`/`validate:build`.
- CI workflow: install → lint (ESLint SARIF) → typecheck → test → build, Postgres service container for DB tests.
- Husky pre-commit (`gitleaks git --staged`) and pre-push (`yarn validate`); `.gitleaks.toml` allowlist.
- Dependabot `npm` entry at root.
- Thika CD: Dockerfiles + compose, GHCR image push, SSH deploy on `master`, migration, healthcheck, SHA rollback; secrets `SSH_HOST`, `SSH_USER`, `SSH_KEY`, `GHCR_TOKEN`; Cloudflare Tunnel and daily off-server `pg_dump` backup.

## Gaps / not yet present
- No `package.json`, lockfile, `.gitignore`, Dockerfile, docker-compose, app tests, linter, or typechecker.
- `votes.json` is runtime data and must be gitignored once `.gitignore` is added.
- No environment/config handling; port 3000 is hard-coded.
- `OPENCODE_API_KEY` secret must be configured in GitHub for the opencode workflow to run.

## Tooling conventions to adopt when setup begins
- Pin Node version; add scripts for test/lint/typecheck and document them in `AGENTS.md`.
- Keep secrets in environment variables (`.env` untracked; commit `.env.example`).
- OTP codes stored hashed; phone numbers never logged or exposed.
