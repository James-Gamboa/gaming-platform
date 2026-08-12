import type { ExploreDesk } from "@/lib/explore-desk";
import type { PlaytimeBand } from "@/lib/playtime-estimates";
import { matchesPlaytimeBand } from "@/lib/playtime-estimates";
import type { RawgGamesQuery } from "@/lib/rawg/rawg-fetch";
import type { RawgGameResult } from "@/types/rawg";

export type ExploreSortKey = "trending" | "rating" | "released" | "metacritic";

export type ExploreFilters = {
  sort: ExploreSortKey;
  genreId?: number;
  /** Kept for legacy URLs; IGDB does not expose playtime, so UI no longer surfaces it. */
  playtimeBand?: PlaytimeBand;
  year?: number;
  metacriticMin?: number;
  search?: string;
};

/** Editorial default sort per discovery category. */
export const getDefaultSortForDesk = (desk: ExploreDesk): ExploreSortKey => {
  if (desk === "new-releases") {
    return "released";
  }
  if (desk === "top-games") {
    return "rating";
  }
  return "trending";
};

/** Sort tabs surfaced per desk — first item is the desk default. */
export const getSortOptionsForDesk = (desk: ExploreDesk): ExploreSortKey[] => {
  if (desk === "new-releases") {
    return ["released", "trending", "rating", "metacritic"];
  }
  if (desk === "top-games") {
    return ["rating", "metacritic", "released", "trending"];
  }
  return ["trending", "rating", "released", "metacritic"];
};

const SORT_ORDERING: Record<ExploreSortKey, string> = {
  trending: "-added",
  rating: "-rating",
  released: "-released",
  metacritic: "-metacritic",
};

const parsePositiveInt = (value: string | undefined): number | undefined => {
  if (!value?.trim()) {
    return undefined;
  }
  const n = Number.parseInt(value, 10);
  if (!Number.isFinite(n) || n <= 0) {
    return undefined;
  }
  return n;
};

const parsePlaytimeBand = (
  value: string | undefined,
): PlaytimeBand | undefined => {
  if (value === "short" || value === "medium" || value === "long") {
    return value;
  }
  return undefined;
};

const parseSort = (
  value: string | undefined,
  fallback: ExploreSortKey,
): ExploreSortKey => {
  if (value === "added") {
    return "trending";
  }
  if (
    value === "rating" ||
    value === "released" ||
    value === "metacritic" ||
    value === "trending"
  ) {
    return value;
  }
  return fallback;
};

const pickParam = (
  searchParams: Record<string, string | string[] | undefined>,
  key: string,
): string | undefined => {
  const raw = searchParams[key];
  if (Array.isArray(raw)) {
    return raw[0];
  }
  return raw;
};

export const parseExploreFilters = (
  searchParams: Record<string, string | string[] | undefined>,
): ExploreFilters => {
  const genreId = parsePositiveInt(pickParam(searchParams, "genre"));
  const year = parsePositiveInt(pickParam(searchParams, "year"));
  const metacriticMin = parsePositiveInt(pickParam(searchParams, "mc"));
  const search = pickParam(searchParams, "q")?.trim() || undefined;
  const sortRaw = pickParam(searchParams, "sort");

  return {
    sort: parseSort(sortRaw, "trending"),
    genreId,
    playtimeBand: parsePlaytimeBand(pickParam(searchParams, "playtime")),
    year,
    metacriticMin,
    search,
  };
};

/** Applies desk-specific default sort when the URL omits `sort`. */
export const parseExploreFiltersForDesk = (
  desk: ExploreDesk,
  searchParams: Record<string, string | string[] | undefined>,
): ExploreFilters => {
  const parsed = parseExploreFilters(searchParams);
  const hasSortParam = Boolean(pickParam(searchParams, "sort"));
  const defaultSort = getDefaultSortForDesk(desk);

  return {
    ...parsed,
    sort: hasSortParam
      ? parseSort(pickParam(searchParams, "sort"), defaultSort)
      : defaultSort,
  };
};

export const buildExploreFiltersQueryString = (
  desk: ExploreDesk,
  filters: ExploreFilters,
): string => {
  const usp = new URLSearchParams();
  usp.set("desk", desk);
  const defaultSort = getDefaultSortForDesk(desk);
  if (filters.sort !== defaultSort) {
    usp.set("sort", filters.sort);
  }
  if (filters.genreId) {
    usp.set("genre", String(filters.genreId));
  }
  if (filters.year) {
    usp.set("year", String(filters.year));
  }
  if (filters.metacriticMin) {
    usp.set("mc", String(filters.metacriticMin));
  }
  if (filters.search) {
    usp.set("q", filters.search);
  }
  return `?${usp.toString()}`;
};

const yearToDateRange = (year: number): string => {
  return `${year}-01-01,${year}-12-31`;
};

/**
 * Merges URL-driven explore filters into a desk base IGDB catalog query.
 * Year / critic floor / genre / search override the desk defaults when set.
 */
export const mergeExploreFiltersIntoQuery = (
  base: RawgGamesQuery,
  filters: ExploreFilters,
): RawgGamesQuery => {
  const next: RawgGamesQuery = {
    ...base,
    ordering: SORT_ORDERING[filters.sort] ?? base.ordering,
  };

  if (filters.genreId) {
    next.genres = String(filters.genreId);
  }

  if (filters.year) {
    next.dates = yearToDateRange(filters.year);
  }

  if (filters.metacriticMin) {
    const min = Math.min(100, Math.max(0, filters.metacriticMin));
    next.metacritic = `${min},100`;
  }

  if (filters.search) {
    next.search = filters.search;
  }

  return next;
};

export const filterGamesByPlaytimeBand = (
  games: RawgGameResult[],
  band: PlaytimeBand | undefined,
): RawgGameResult[] => {
  if (!band) {
    return games;
  }
  return games.filter((game) =>
    matchesPlaytimeBand(game.playtime ?? undefined, band),
  );
};

export const hasActiveExploreFilters = (
  desk: ExploreDesk,
  filters: ExploreFilters,
): boolean =>
  filters.sort !== getDefaultSortForDesk(desk) ||
  Boolean(filters.genreId) ||
  Boolean(filters.year) ||
  Boolean(filters.metacriticMin) ||
  Boolean(filters.search);
