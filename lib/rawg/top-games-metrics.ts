/**
 * Top games desk pool — IGDB filters anchor on Metacritic (`ordering=-metacritic`, score band).
 * Final ordering on the hub applies `sortGamesByHybridDiscoveryScore` (Metacritic-dominant blend).
 */

import type { RawgGameResult } from "@/types/rawg";

/** IGDB `metacritic` query: `min,max` Metascore band (inclusive). */
export const TOP_DESK_METACRITIC_RANGE = "70,100";

/** Keep rows that still carry a numeric Metascore after client filters (defensive). */
export const sliceMetacriticRankedGames = (
  games: readonly RawgGameResult[],
  limit = 24,
): RawgGameResult[] => {
  const scored = games.filter(
    (g) => typeof g.metacritic === "number" && g.metacritic > 0,
  );
  if (scored.length >= Math.min(limit, 4)) {
    return scored.slice(0, limit);
  }
  return [...games].slice(0, limit);
};
