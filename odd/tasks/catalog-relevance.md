# Catalog relevance

## Objective
Home rails show relevant, popular and anticipated games instead of obscure titles. Example: a Rayman remake released this week must appear; random low-signal indies should not crowd it out.

## Problem
- **New releases** sort only by `first_release_date desc` over a 14-day window, capped at 120 rows. They have no relevance floor or ranking.
- **Upcoming** shows the 4 soonest games by date, not the most anticipated.
- **Trending and hero picks** use `hypes desc` with `hypes != null`.
  - Games with few or null hypes get dropped.
  - There is no PopScore and no `game_type` filtering, so DLC, bundles and mods can leak in.
- `version_parent = null` and `cover != null` may hide fresh entries. This is unverified.

## Scope
- A relevance score combines IGDB PopScore (`popularity_primitives`), `hypes`, `follows` and `total_rating_count`.
- Apply it to the new releases, upcoming, trending and hero rails.
- Use a `game_type` allowlist: main game, remake, remaster, expanded game, standalone expansion, port.
- Keep a minimum-signal floor that relaxes when too few games qualify.

## Constraints
- Every change degrades gracefully. If PopScore fails, rank by the IGDB fields. If filtering leaves too few games, relax the floor.
- No live IGDB credentials exist locally, so field names follow the IGDB API docs.

## TDD
- Mode: strict.
- Runner: **missing**.
- Checks: `pnpm typecheck` and `pnpm build`. Ranking logic lives in pure functions.

## Tasks
- [x] R1 Relevance scoring module, with PopScore fetch and pure ranking functions. Evidence: lib/ranking/game-relevance.ts, lib/igdb/igdb-popscore.ts, lib/rawg/ranked-catalog.ts; tsx sanity run ranked high-signal games first and relaxed the floor.
- [x] R2 Apply it to New releases (fetch the window wide, rank, floor). Evidence: HomeNewReleasesPortal uses 5x40 pages plus rankCatalogGames; typecheck and build pass.
- [x] R3 Apply it to Upcoming (anticipation-ranked within the window), Trending and hero. Evidence: upcoming ranks 50 candidates, shows the top 4 by date; trending/hero use fetchTrendingCandidates (-added plus -ratingcount); typecheck and build pass.
- [x] R4 `game_type` allowlist in the IGDB query. Evidence: igdb-games.ts clause `(game_type = (0,4,8,9,10,11) | game_type = null)`; ids not verifiable in the docs (runtime endpoint).
- [ ] R5 PR, CodeRabbit check, and production verification against this week's releases.

## Acceptance criteria
- New releases lead with the most relevant games in the window.
- Obscure zero-signal titles only fill remaining slots.
- typecheck and build pass.
