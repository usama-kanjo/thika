# Active context — Thika (ثقة)

## Current focus
- Idea validation via the Arabic RTL landing poll (`index.html` + `server.js`).
- Documentation baseline created: `AGENTS.md` + `memory-bank/`.
- No production code for the PRD product exists yet.

## Recent changes
- Added `AGENTS.md` and `memory-bank/` (projectbrief, productContext, systemPatterns, techContext, activeContext, progress).
- Added `README.md` (English), `Docs/README.ar.md`, `Docs/README.tr.md`, and `LICENSE` (AGPL-3.0).
- CI Phase A added from authInMern patterns: gitleaks, CodeQL, labeler, release drafter, opencode bot workflows; Dependabot (github-actions); issue templates; `SECURITY.md`; `CODE_OF_CONDUCT.md`.
- `index.html`, `server.js`, and `Docs/PRD-thika.md` left unchanged.

## CI/CD decisions
- Source of pattern: `/home/usama/Project/authInMern` (its CI is lint + gitleaks + labeler + release drafter + opencode + Dependabot + Husky; it has no automated CD).
- Phase A (no app code needed) applied now; Phase B deferred until the Next.js/Express/Postgres scaffold exists.
- Extras chosen beyond authInMern: test + typecheck + build steps in CI and CodeQL (CodeQL added now; test/typecheck/build in Phase B).
- Not selected: Trivy, preview deployments, staging, Lighthouse CI, Renovate, scheduled backup job (backup still required by PRD and planned under Phase B CD).
- Repo is public; branch is `master`.

## Decisions
- Memory bank lives at repo root in `memory-bank/`.
- Documentation language: English; READMEs also provided in Arabic and Turkish under `Docs/`.
- License: GNU Affero General Public License v3.0.
- Keep the validation landing as-is; treat it as a throwaway artifact.
- This session is documentation only; stack scaffold comes later.

## Known gaps / design questions to resolve
1. **Bad-rating notification channel**: owner replies in-app, but the customer has no account session/notification mechanism defined and phone numbers are private. Need SMS/WhatsApp outbound notification or a customer inbox by phone.
2. **First admin bootstrap**: how the initial admin account is created.
3. **OTP rate limits**: whether 3 requests/hour is per phone, per IP, or both.
4. **Latest-score rule vs hashtags/comments**: whether older comments and their hashtags remain visible when a newer rating supersedes the score.
5. **Cold-start ranking**: global average `m` when few ratings exist.
6. **QR slug generation**: format, uniqueness, regeneration policy.

## Open product questions (from PRD, unanswered)
- SMS provider: Syriatel/MTN or WhatsApp?
- Launch city and categories (assumed: one city; shops and restaurants)?
- Who adds shops (assumed: owner requests, admin approves)?

## Next steps
- User to answer open questions above; record answers here.
- Then scaffold per `Docs/PRD-thika.md` §11, starting with DB, and add `.gitignore`/README.
