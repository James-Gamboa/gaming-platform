import {
  catalogAdultFilterDisabled,
  filterNonAdultCatalogGames,
} from "@/lib/rawg/catalog-content-policy";
import { hasIgdbCredentials } from "@/lib/igdb/igdb-credentials";
import { fetchIgdbGamesList, fetchIgdbGenresList } from "@/lib/igdb/igdb-games";
import type {
  RawgGamesListResponse,
  RawgGenresListResponse,
} from "@/types/rawg";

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

const applyAdultFilter = (
  data: RawgGamesListResponse,
): RawgGamesListResponse => {
  if (!catalogAdultFilterDisabled()) {
    data.results = filterNonAdultCatalogGames(data.results);
  }
  return data;
};

/**
 * Catalog games list — **IGDB only** (Steam is used separately for news).
 */
export const fetchRawgGames = async (
  query: RawgGamesQuery,
): Promise<RawgGamesListResponse | null> => {
  if (!hasIgdbCredentials()) {
    return null;
  }
  const igdb = await fetchIgdbGamesList(query);
  if (!igdb) {
    return null;
  }
  return applyAdultFilter(igdb);
};

export const fetchRawgGenres = async (
  pageSize = 40,
): Promise<RawgGenresListResponse | null> => {
  if (!hasIgdbCredentials()) {
    return null;
  }
  return fetchIgdbGenresList(pageSize);
};

/** @deprecated Use {@link hasCatalogCredentials} — kept for call-site compatibility. */
export const hasRawgCredentials = (): boolean => hasIgdbCredentials();

export const hasCatalogCredentials = (): boolean => hasIgdbCredentials();
