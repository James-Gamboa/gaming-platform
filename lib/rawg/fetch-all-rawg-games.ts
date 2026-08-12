import { fetchRawgGames, type RawgGamesQuery } from "@/lib/rawg/rawg-fetch";
import type { RawgGameResult } from "@/types/rawg";

/** IGDB / catalog page size cap used by list queries. */
const CATALOG_GAMES_PAGE_SIZE = 40;

/**
 * Safety cap so SSR does not loop unbounded (40 × 5 = 200 titles max per filter).
 */
const MAX_PAGES = 5;

export type FetchAllRawgGamesOptions = {
  maxPages?: number;
  pageSize?: number;
};

/**
 * Walks catalog pagination until a page returns fewer than `pageSize` results
 * or {@link MAX_PAGES} is reached. Works for IGDB (no `next` URL) and legacy shapes.
 */
export const fetchAllRawgGames = async (
  query: RawgGamesQuery,
  options?: FetchAllRawgGamesOptions,
): Promise<RawgGameResult[]> => {
  const pageSize = options?.pageSize ?? CATALOG_GAMES_PAGE_SIZE;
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

    if (payload.results.length < pageSize) {
      break;
    }
    if (payload.next === null && page === 1 && !payload.count) {
      break;
    }
  }

  return merged;
};
