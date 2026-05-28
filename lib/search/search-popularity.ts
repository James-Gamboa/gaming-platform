import type { RawgGameResult } from "@/types/rawg";

/**
 * Popularity tie-breaker for search ranking — favors widely rated / wishlisted titles.
 */
export const getGamePopularityScore = (game: RawgGameResult): number => {
  const rating = game.rating ?? 0;
  const ratingsCount = game.ratings_count ?? 0;
  const metacritic = game.metacritic ?? 0;
  const added = game.added ?? 0;

  const ratingPart = rating * 12;
  const countPart = Math.min(Math.log10(Math.max(ratingsCount, 1)) * 18, 54);
  const metaPart = metacritic > 0 ? metacritic / 4 : 0;
  const addedPart = Math.min(Math.log10(Math.max(added, 1)) * 10, 30);

  return Math.round(ratingPart + countPart + metaPart + addedPart);
};
