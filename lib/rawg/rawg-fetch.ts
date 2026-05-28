import {
  catalogAdultFilterDisabled,
  filterNonAdultCatalogGames,
} from "@/lib/rawg/catalog-content-policy";
import { toRawgSearchParam } from "@/lib/search/normalize-search-query";
import type {
  RawgGamesListResponse,
  RawgGenresListResponse,
} from "@/types/rawg";

const RAWG_BASE = "https://api.rawg.io/api";

/** ISR window — fresher catalog without hammering RAWG (adjust as needed). */
const RAWG_REVALIDATE_SECONDS = 900;

const getRawgApiKey = (): string | undefined => {
  const key = process.env.RAWG_API_KEY;
  if (!key || key.trim().length === 0) {
    return undefined;
  }
  return key.trim();
};

export type RawgGamesQuery = {
  pageSize: number;
  page?: number;
  ordering?: string;
  genres?: string;
  tags?: string;
  dates?: string;
  search?: string;
  metacritic?: string;
  excludeAdditions?: boolean;
  excludeParents?: boolean;
};

/**
 * Fetches a page of games from RAWG. Returns null when the key is missing or the request fails.
 * @see https://rawg.io/apidocs
 */
export const fetchRawgGames = async (
  query: RawgGamesQuery,
): Promise<RawgGamesListResponse | null> => {
  const key = getRawgApiKey();
  if (!key) {
    return null;
  }
  const url = new URL(`${RAWG_BASE}/games`);
  url.searchParams.set("key", key);
  url.searchParams.set("page_size", String(query.pageSize));
  if (query.page && query.page > 1) {
    url.searchParams.set("page", String(query.page));
  }
  if (query.ordering) {
    url.searchParams.set("ordering", query.ordering);
  }
  if (query.genres) {
    url.searchParams.set("genres", query.genres);
  }
  if (query.tags) {
    url.searchParams.set("tags", query.tags);
  }
  if (query.dates) {
    url.searchParams.set("dates", query.dates);
  }
  if (query.metacritic) {
    url.searchParams.set("metacritic", query.metacritic);
  }
  if (query.search && query.search.trim().length > 0) {
    url.searchParams.set("search", toRawgSearchParam(query.search));
  }
  if (query.excludeAdditions) {
    url.searchParams.set("exclude_additions", "true");
  }
  if (query.excludeParents) {
    url.searchParams.set("exclude_parents", "true");
  }

  try {
    const res = await fetch(url.toString(), {
      next: { revalidate: RAWG_REVALIDATE_SECONDS },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      return null;
    }
    const data = (await res.json()) as RawgGamesListResponse;
    if (!catalogAdultFilterDisabled()) {
      data.results = filterNonAdultCatalogGames(data.results);
    }
    return data;
  } catch {
    return null;
  }
};

export const fetchRawgGenres = async (
  pageSize = 40,
): Promise<RawgGenresListResponse | null> => {
  const key = getRawgApiKey();
  if (!key) {
    return null;
  }
  const url = new URL(`${RAWG_BASE}/genres`);
  url.searchParams.set("key", key);
  url.searchParams.set("page_size", String(pageSize));

  try {
    const res = await fetch(url.toString(), {
      next: { revalidate: 86_400 },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      return null;
    }
    return (await res.json()) as RawgGenresListResponse;
  } catch {
    return null;
  }
};

export const hasRawgCredentials = (): boolean => Boolean(getRawgApiKey());
