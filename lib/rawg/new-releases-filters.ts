import type { RawgGamesQuery } from "@/lib/rawg/rawg-fetch";
import {
  catalogListingExclusions,
  formatRawgIsoUtc,
  releasedBetweenRollingDays,
  topRatedEligibleReleaseDates,
} from "@/lib/rawg/catalog-query-helpers";

export const NEW_RELEASES_FILTER_VALUES = [
  "last14",
  "upcoming",
  "added",
  "popular",
  "indie",
  "genres",
] as const;

/** Primary segmented-control filters (genres remains URL-compatible). */
export const NEW_RELEASES_PRIMARY_FILTER_VALUES = [
  "last14",
  "upcoming",
  "added",
  "popular",
  "indie",
] as const;

export type NewReleasesFilterValue =
  (typeof NEW_RELEASES_FILTER_VALUES)[number];

/** Legacy URL/query value — maps to {@link NEW_RELEASES_RECENT_SHIP_DAY_WINDOW}. */
const LEGACY_LAST30_FILTER = "last30";
/** Former “Tendencias” filter — folded into most-anticipated. */
const LEGACY_TRENDING_FILTER = "trending";

/**
 * Rolling UTC window (calendar days) for the default “new releases” rail — excludes
 * titles that shipped longer ago than this span from today’s UTC date.
 */
export const NEW_RELEASES_RECENT_SHIP_DAY_WINDOW = 14;

/** Default: newest retail dates first within {@link NEW_RELEASES_RECENT_SHIP_DAY_WINDOW}. */
export const DEFAULT_NEW_RELEASES_FILTER: NewReleasesFilterValue = "last14";

export const parseNewReleasesFilter = (
  value: string | string[] | undefined,
): NewReleasesFilterValue => {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) {
    return DEFAULT_NEW_RELEASES_FILTER;
  }
  if (raw === LEGACY_LAST30_FILTER || raw === "aaa") {
    return "last14";
  }
  if (raw === LEGACY_TRENDING_FILTER) {
    return "added";
  }
  if (NEW_RELEASES_FILTER_VALUES.includes(raw as NewReleasesFilterValue)) {
    return raw as NewReleasesFilterValue;
  }
  return DEFAULT_NEW_RELEASES_FILTER;
};

export const parseGenreIdParam = (
  value: string | string[] | undefined,
): number | undefined => {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) {
    return undefined;
  }
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return undefined;
  }
  return parsed;
};

/**
 * Maps UI filter selections to IGDB catalog query parameters.
 * Shaped around fields IGDB actually returns reliably: release dates, hypes,
 * total_rating, and genre ids (not IGDB-style category/tag filters).
 */
export const buildRawgQueryForNewReleasesFilter = (params: {
  filter: NewReleasesFilterValue;
  genreId?: number;
}): RawgGamesQuery => {
  const ex = catalogListingExclusions();
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
  const tomorrowIso = formatRawgIsoUtc(tomorrow);
  const farFuture = "2035-12-31";

  if (params.filter === "last14") {
    return {
      pageSize: 24,
      ordering: "-released",
      dates: releasedBetweenRollingDays(NEW_RELEASES_RECENT_SHIP_DAY_WINDOW),
      ...ex,
    };
  }

  if (params.filter === "upcoming") {
    return {
      pageSize: 24,
      ordering: "released",
      dates: `${tomorrowIso},${farFuture}`,
      ...ex,
    };
  }

  /**
   * Mejor valorados → all-time IGDB `total_rating` (no release-date window so
   * classics like Ocarina of Time can appear).
   */
  if (params.filter === "popular") {
    return {
      pageSize: 24,
      ordering: "-rating",
      ...ex,
    };
  }

  /**
   * Más esperados → IGDB `hypes` (wishlist heat). No past-only date clamp so
   * unreleased titles like GTA VI stay eligible.
   */
  if (params.filter === "added") {
    return {
      pageSize: 24,
      ordering: "-added",
      ...ex,
    };
  }

  /** Indie → IGDB genre id 32; sort by rating among titles that have scores. */
  if (params.filter === "indie") {
    return {
      pageSize: 24,
      ordering: "-rating",
      genres: "32",
      dates: topRatedEligibleReleaseDates(),
      ...ex,
    };
  }

  if (params.filter === "genres") {
    const genre = params.genreId ? String(params.genreId) : undefined;
    return {
      pageSize: 24,
      ordering: "-rating",
      ...(genre ? { genres: genre } : {}),
      dates: topRatedEligibleReleaseDates(),
      ...ex,
    };
  }

  return {
    pageSize: 12,
    ordering: "-rating",
    dates: topRatedEligibleReleaseDates(),
    ...ex,
  };
};
