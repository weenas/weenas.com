# weenas.com — AI agent rules

These rules exist because on 2026-12-10 a round of site-unification work was largely false-closed: tests deleted, a crashing endpoint, a modal that did not exist, and a blank production page. Follow them exactly.

## Roles and scope

- You are the implementer. Work only on the issue you were assigned.
- Xiang is the decision-maker: product, brand, spending, deployment topology, and version bumps are his calls. Archer writes the briefs and reviews.
- Report out-of-scope findings; do not fix them on the side.
- Before starting, read the full issue, the status of its dependencies, and this repo's docs, tests, and CI. If a dependency is not deployed yet, stop and report. Never code against an imagined interface.

## Definition of done

- In the PR, map every acceptance item in the issue to evidence: command output, test names, live URL checks, screenshots, or exact browser steps. "Implemented" without evidence is not done.
- If anything is incomplete, use `Refs #N`, never `Closes`/`Fixes`, and state plainly what is missing. Never close an issue by hand to look finished.
- No stubs, placeholders, TODOs, dead code, or surface-only changes reported as complete. (2026-12-10: a URL/logo swap was merged as a full UI unification; a modal that did not exist was closed as done.)
- If blocked, stop and report the blocker honestly. Do not guess, work around it silently, or pretend.

## Tests: hard line

- NEVER delete, empty, skip, or weaken tests to make CI green. On 2026-12-10 identity PR #56 emptied five test files to 0 bytes (-559 lines) and added none; that must never happen again. If a test fails, fix the code. If you cannot, stop and report.
- Every new endpoint or behavior needs a test that actually calls it. The session-probe endpoint shipped calling `current_user()` without its required `db` argument and returned 500 on every request because nothing had ever invoked it.

## CI and diff hygiene

- Wait for all required checks to pass before requesting a merge. Never merge on red CI (2026-12-10: admin merged with failing CI and production served a blank page).
- Before submitting, review your own diff for accidental deletions, empty files, and large unrelated changes. Explain any large deletion in the PR.
- If this repo has no CI for what you changed, say so in the PR and show the local commands you ran instead.

## Deployment verification

- Merged is not deployed. Confirm production is running the target commit and test the live site. Watch for stale caches, immutable cache headers, and Cloudflare not backfilling missed pushes.
- If you did not verify deployment, write "not verified". Never claim deployed or fixed without a live check.

## Browser acceptance

- UI and login changes require a real browser, full flows: log in -> refresh -> log out (and cross-site effect where relevant), light/dark/system theme surviving refresh, desktop and 375px, and both a clean browser and one carrying old caches/markers. Reading the code is not acceptance.

## Boundaries

- Do not touch secrets, production data, DNS, Cloudflare Access, billing, or account settings. Secrets never go into the repo, issues, PRs, or logs.
- Do not add paid services or heavy dependencies without saying so and getting Xiang's approval.
- Cross-repo contracts (APIs, cookies, component attributes) are never changed unilaterally: update every consumer and list them in the PR.
- Commit messages, PR titles/bodies, and code comments are entirely in English. Product-facing copy keeps its own language.

## This repo

- Checks (from `package.json`): `npm run build` (Astro). There is no test script; say so in the PR and show the build output plus browser checks. CI, if added, is the source of truth.
- Pure static site, SEO matters: header/footer are build-time HTML, visible without JavaScript. Do not turn this into an app.
- Footer must never lose: short company name 映湾科技 (not the full legal name), ICP filing 蜀ICP备2026077543号, and hello@yingwan.net.
- Login state here is probe-and-display only against id.weenas.com. No server session, no stored tokens on this site; a failed probe leaves the page as-is.
- GameBay was removed from the homepage by Xiang's instruction; do not add it back without his explicit say-so.
- This site is the visual reference for the shared components (footer/theme/language); if you change those forms here, flag the static.weenas.com contract in the PR instead of drifting silently.
