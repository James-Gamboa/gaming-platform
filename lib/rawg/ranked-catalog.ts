import "server-only";

import { fetchIgdbPopScores, type PopScoreMode } from "@/lib/igdb/igdb-popscore";
import {
  rankByRelevance,
  type RankByRelevanceOptions,
} from "@/lib/ranking/game-relevance";
import {
  catalogListingExclusions,
  trendingEligibleReleaseDates,
} from "@/lib/rawg/catalog-query-helpers";
import { fetchRawgGames } from "@/lib/rawg/rawg-fetch";
import type { RawgGameResult } from "@/types/rawg";

/** Upper bound on how long ranking waits for PopScore before using field signals only. */
const POPSCORE_DEADLINE_MS = 3_500;

const withDeadline = async <T>(
  promise: Promise<T>,
  ms: number,
): Promise<T | undefined> => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<undefined>((resolve) => {
    timer = setTimeout(() => resolve(undefined), ms);
  });
  try {
    return await Promise.race([promise, deadline]);
  } catch {
    return undefined;
  } finally {
    clearTimeout(timer);
  }
};

/**
 * Fetches PopScore for the pool (bounded wait; undefined on timeout or failure) and
 * ranks it by relevance. Games without known PopScore use field signals only.
 */
export const rankCatalogGames = async (
  games: RawgGameResult[],
  options: RankByRelevanceOptions & { mode?: PopScoreMode },
): Promise<RawgGameResult[]> => {
  if (games.length === 0) {
    return games;
  }
  const pop = await withDeadline(
    fetchIgdbPopScores(
      games.map((game) => game.id),
      options.mode ?? "released",
    ),
    POPSCORE_DEADLINE_MS,
  );
  return rankByRelevance(games, pop, options);
};

export const dedupeGamesById = (games: RawgGameResult[]): RawgGameResult[] => {
  const byId = new Map<number, RawgGameResult>();
  for (const game of games) {
    if (!byId.has(game.id)) {
      byId.set(game.id, game);
    }
  }
  return [...byId.values()];
};

/**
 * Trending / hero candidates: hyped titles plus the most-rated titles of the last
 * 3 years, so recent hits with few hypes still qualify. Rank the result afterwards.
 */
export const fetchTrendingCandidates = async (
  pageSize = 40,
): Promise<RawgGameResult[]> => {
  const base = {
    pageSize,
    dates: trendingEligibleReleaseDates(),
    ...catalogListingExclusions(),
  };
  // The hype-ordered query is the baseline the rails always waited for. The
  // extra rating-count query only adds candidates, so its wait is bounded:
  // if it is slow, render with the hyped candidates instead of blocking.
  const [hyped, rated] = await Promise.all([
    fetchRawgGames({ ...base, ordering: "-added" }),
    withDeadline(
      fetchRawgGames({ ...base, ordering: "-ratingcount" }).catch(() => null),
      EXTRA_CANDIDATES_DEADLINE_MS,
    ),
  ]);
  return dedupeGamesById([...(hyped?.results ?? []), ...(rated?.results ?? [])]);
};

/** Upper bound for the supplementary rating-count candidates query. */
const EXTRA_CANDIDATES_DEADLINE_MS = 4000;

/** Resolves with `null` if `promise` has not settled within `ms`. */
const withDeadline = <T>(promise: Promise<T | null>, ms: number): Promise<T | null> =>
  new Promise((resolve) => {
    const timer = setTimeout(() => resolve(null), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      () => {
        clearTimeout(timer);
        resolve(null);
      },
    );
  });
