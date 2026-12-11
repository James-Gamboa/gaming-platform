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

/**
 * Fetches PopScore for the pool (empty map on failure) and ranks it by relevance.
 */
export const rankCatalogGames = async (
  games: RawgGameResult[],
  options: RankByRelevanceOptions & { mode?: PopScoreMode },
): Promise<RawgGameResult[]> => {
  if (games.length === 0) {
    return games;
  }
  const popMap = await fetchIgdbPopScores(
    games.map((game) => game.id),
    options.mode ?? "released",
  );
  return rankByRelevance(games, popMap, options);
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
  const [hyped, rated] = await Promise.all([
    fetchRawgGames({ ...base, ordering: "-added" }),
    fetchRawgGames({ ...base, ordering: "-ratingcount" }),
  ]);
  return dedupeGamesById([...(hyped?.results ?? []), ...(rated?.results ?? [])]);
};
