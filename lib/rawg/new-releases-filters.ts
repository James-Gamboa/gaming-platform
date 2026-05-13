import type { RawgGamesQuery } from "@/lib/rawg/rawg-fetch";

export const NEW_RELEASES_FILTER_VALUES = [
  "last30",
  "trending",
  "upcoming",
  "popular",
  "added",
  "genres",
] as const;

export type NewReleasesFilterValue =
  (typeof NEW_RELEASES_FILTER_VALUES)[number];

export const DEFAULT_NEW_RELEASES_FILTER: NewReleasesFilterValue = "popular";

export const parseNewReleasesFilter = (
  value: string | string[] | undefined,
): NewReleasesFilterValue => {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) {
    return DEFAULT_NEW_RELEASES_FILTER;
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

const formatIsoDate = (d: Date) => d.toISOString().slice(0, 10);

/**
 * Maps UI filter selections to RAWG `/games` query parameters.
 * @see https://rawg.io/apidocs
 */
export const buildRawgQueryForNewReleasesFilter = (params: {
  filter: NewReleasesFilterValue;
  genreId?: number;
}): RawgGamesQuery => {
  const today = new Date();
  const end = formatIsoDate(today);
  const startLast30 = new Date(today);
  startLast30.setUTCDate(startLast30.getUTCDate() - 30);
  const startLast30Iso = formatIsoDate(startLast30);
  const tomorrow = new Date(today);
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
  const tomorrowIso = formatIsoDate(tomorrow);
  const farFuture = "2035-12-31";

  if (params.filter === "last30") {
    return {
      pageSize: 12,
      ordering: "-released",
      dates: `${startLast30Iso},${end}`,
    };
  }

  if (params.filter === "trending") {
    return {
      pageSize: 12,
      ordering: "-added",
    };
  }

  if (params.filter === "upcoming") {
    return {
      pageSize: 12,
      ordering: "released",
      dates: `${tomorrowIso},${farFuture}`,
    };
  }

  if (params.filter === "popular") {
    return {
      pageSize: 12,
      ordering: "-rating",
    };
  }

  if (params.filter === "added") {
    return {
      pageSize: 12,
      ordering: "-added",
    };
  }

  if (params.filter === "genres") {
    const genre = params.genreId ? String(params.genreId) : undefined;
    return {
      pageSize: 12,
      ordering: "-rating",
      ...(genre ? { genres: genre } : {}),
    };
  }

  return {
    pageSize: 12,
    ordering: "-rating",
  };
};
