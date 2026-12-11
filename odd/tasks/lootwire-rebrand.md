# Lootwire rebrand

## Objective
Rebrand JamesXP into **Lootwire** — a gaming wire for news, live trends, and loot (deals and free games) — and enrich the platform with more interesting content sources.

## Problem / Why
- The name "JamesXP" reads as a personal project, not a platform.
- The identity is inconsistent: Geist plus four Google Fonts compete, the logo is a 1536x1024 PNG reused as the favicon, and agency-template leftovers remain.
- Content is limited to the IGDB catalog and Steam news. There is no live signal (who plays what now) and no deals.

## Scope
- Brand: name, tagline, metadata, i18n copy (en/es), `design.md`, logo mark (SVG), favicon/app icon, typography (one display and one body font via next/font), refreshed palette tokens.
- Cleanup: agency-template leftovers (`HomeServiceTile`, `project-*` images).
- SEO basics: `manifest`, `robots`, `sitemap`.
- New sources:
  - Twitch Helix top games (reuses the existing Twitch credentials).
  - Steam concurrent players.
  - CheapShark deals.
  - Epic free games.
- Portfolio (`James-Gamboa/portfolio-james`): update the project entry (en/es) to Lootwire.

## Constraints
- English for code and UI copy; Spanish i18n strings live in `lang/messages/es.json`.
- Every new source degrades gracefully: on missing keys or network failure, its section hides and nothing crashes.
- Do not rename `lib/rawg/*` in this feature. It is a large mechanical rename and gets a follow-up.

## TDD
- Mode: strict (session config).
- Runner: **missing**. The repo has no test runner or test script.
- Applicable checks: `pnpm typecheck`, `pnpm build`.

## Tasks
- [x] T1 Brand identity: name/copy/metadata/design.md, SVG logo mark plus app icon, typography consolidation, palette refresh.
  - Evidence: typecheck and build pass. `rg jamesxp` is empty. Visual contrast is not yet checked in a browser.
- [x] T2 Cleanup of template leftovers, plus manifest/robots/sitemap.
  - Removed HomeServiceTile and home-project-tile.
  - Kept `project-*.png`: it is still used as placeholder cover art.
  - Build emits /manifest.webmanifest, /robots.txt and /sitemap.xml.
- [x] T3 New sources: Twitch top games, Steam player counts on game detail, CheapShark deals, Epic free games (lib plus home sections).
  - Evidence: typecheck and build pass.
  - Live zod probes passed for CheapShark (12/12), Epic (12/12) and Steam players (appid 730).
  - Twitch is implemented but not live-tested, because there is no local `.env`.
  - Nothing is checked in a browser yet.
- [x] T4 Portfolio entry update: portfolio-james#37.
  - Pending: replace the jamesxp.webp screenshot after deploy.
- [x] T5 Open PRs and check CodeRabbit.
  - gaming-platform#3 is the rebrand PR.
  - Test PR #2 (planted bug) got a CodeRabbit review in Spanish that flagged both planted defects, so CodeRabbit is confirmed active.
  - Opened `.coderabbit.yaml` PRs in 22 portfolio repos.

## Acceptance criteria
- No "JamesXP" string remains in the app (`rg -i jamesxp` is empty, except git history).
- typecheck and build pass.
- The new sections render with real data when configured and hide when unavailable.

## Progress
- Pulled the latest master (b917e62). Created branch `feat/lootwire-rebrand`.
- CodeRabbit check: no `.coderabbit.yaml`, and no coderabbitai activity on PR #1 (only vercel[bot]).
- The user says CodeRabbit is now installed and watching the repos. Added `.coderabbit.yaml`, and all of its keys validated against the official schema v2. Confirm CodeRabbit activity on the first PR.
