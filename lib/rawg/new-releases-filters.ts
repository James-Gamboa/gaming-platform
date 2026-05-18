import type { RawgGamesQuery } from "@/lib/rawg/rawg-fetch";
import {
  catalogListingExclusions,
  formatRawgIsoUtc,
  releasedBetweenRollingDays,
  releasedBetweenRollingYears,
  trendingEligibleReleaseDates,
} from "@/lib/rawg/catalog-query-helpers";

export const NEW_RELEASES_FILTER_VALUES = [
  "last14",
  "trending",
  "upcoming",
  "added",
  "popular",
  "indie",
  "aaa",
  "genres",
] as const;

/** Primary segmented-control filters (genres remains URL-compatible). */
export const NEW_RELEASES_PRIMARY_FILTER_VALUES = [
  "last14",
  "trending",
  "upcoming",
  "added",
  "popular",
  "indie",
  "aaa",
] as const;

export type NewReleasesFilterValue =
  (typeof NEW_RELEASES_FILTER_VALUES)[number];

/** Legacy URL/query value — maps to {@link NEW_RELEASES_RECENT_SHIP_DAY_WINDOW}. */
const LEGACY_LAST30_FILTER = "last30";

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
  if (raw === LEGACY_LAST30_FILTER) {
    return "last14";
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
 * Maps UI filter selections to RAWG `/games` query parameters.
 * @see https://rawg.io/apidocs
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

  if (params.filter === "trending") {
    return {
      pageSize: 12,
      ordering: "-added",
      dates: trendingEligibleReleaseDates(),
      ...ex,
    };
  }

  if (params.filter === "upcoming") {
    return {
      pageSize: 12,
      ordering: "released",
      dates: `${tomorrowIso},${farFuture}`,
      ...ex,
    };
  }

  if (params.filter === "popular") {
    return {
      pageSize: 12,
      ordering: "-rating",
      dates: releasedBetweenRollingYears(2),
      ...ex,
    };
  }

  if (params.filter === "added") {
    return {
      pageSize: 12,
      ordering: "-added",
      dates: trendingEligibleReleaseDates(),
      ...ex,
    };
  }

  if (params.filter === "indie") {
    return {
      pageSize: 12,
      ordering: "-rating",
      tags: "7",
      dates: releasedBetweenRollingYears(2),
      ...ex,
    };
  }

  if (params.filter === "aaa") {
    return {
      pageSize: 12,
      ordering: "-metacritic",
      metacritic: "80,100",
      dates: releasedBetweenRollingYears(2),
      ...ex,
    };
  }

  if (params.filter === "genres") {
    const genre = params.genreId ? String(params.genreId) : undefined;
    return {
      pageSize: 12,
      ordering: "-rating",
      ...(genre ? { genres: genre } : {}),
      ...ex,
    };
  }

  return {
    pageSize: 12,
    ordering: "-rating",
    dates: releasedBetweenRollingYears(2),
    ...ex,
  };
};
