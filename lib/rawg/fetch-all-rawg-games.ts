import { fetchRawgGames, type RawgGamesQuery } from "@/lib/rawg/rawg-fetch";
import type { RawgGameResult } from "@/types/rawg";

/** RAWG allows up to 40 results per page on `/games`. */
const RAWG_GAMES_PAGE_SIZE = 40;

/**
 * Safety cap so SSR does not loop unbounded (40 × 15 = 600 titles max per filter).
 * Increase only if product needs deeper catalog paging.
 */
const MAX_PAGES = 15;

export type FetchAllRawgGamesOptions = {
  maxPages?: number;
  pageSize?: number;
};

/**
 * Walks RAWG pagination until `next` is null or {@link MAX_PAGES} is reached.
 */
export const fetchAllRawgGames = async (
  query: RawgGamesQuery,
  options?: FetchAllRawgGamesOptions,
): Promise<RawgGameResult[]> => {
  const pageSize = options?.pageSize ?? RAWG_GAMES_PAGE_SIZE;
  const maxPages = options?.maxPages ?? MAX_PAGES;
  const merged: RawgGameResult[] = [];

  for (let page = 1; page <= maxPages; page += 1) {
    const payload = await fetchRawgGames({
      ...query,
      pageSize,
      page,
    });

    if (!payload?.results?.length) {
      break;
    }

    merged.push(...payload.results);

    if (!payload.next) {
      break;
    }
  }

  return merged;
};
