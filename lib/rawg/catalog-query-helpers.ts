import type { RawgGamesQuery } from "@/lib/rawg/rawg-fetch";

export const formatRawgIsoUtc = (d: Date): string =>
  d.toISOString().slice(0, 10);

/** `dates` query: games whose `released` falls in [start, end] (UTC, YYYY-MM-DD). */
export const releasedBetweenRollingDays = (days: number): string => {
  const end = new Date();
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - days);
  return `${formatRawgIsoUtc(start)},${formatRawgIsoUtc(end)}`;
};

export const releasedBetweenRollingYears = (years: number): string => {
  const end = new Date();
  const start = new Date(end);
  start.setUTCFullYear(start.getUTCFullYear() - years);
  return `${formatRawgIsoUtc(start)},${formatRawgIsoUtc(end)}`;
};

/** Reduce DLC / edition noise on discovery lists (matches IGDB dashboard behaviour). */
export const catalogListingExclusions = (): Pick<
  RawgGamesQuery,
  "excludeAdditions" | "excludeParents"
> => ({
  excludeAdditions: true,
  excludeParents: true,
});

/**
 * Whether a IGDB `released` date (YYYY-MM-DD prefix) falls in the same UTC calendar
 * window as {@link releasedBetweenRollingDays} — aligns server validation with the
 * `dates` query sent to IGDB.
 */
export const isReleasedInRollingDayWindow = (
  released: string | null | undefined,
  days: number,
): boolean => {
  if (!released || released.length < 10) {
    return false;
  }
  const windowStr = releasedBetweenRollingDays(days);
  const comma = windowStr.indexOf(",");
  if (comma <= 0) {
    return false;
  }
  const startStr = windowStr.slice(0, comma);
  const endStr = windowStr.slice(comma + 1);
  const rel = released.slice(0, 10);
  return rel >= startStr && rel <= endStr;
};

/**
 * Trending uses IGDB `-added` (wishlist/backlog momentum). Restrict to titles released
 * within this window so decade-old catalogue spikes don’t dominate “trending”.
 */
export const trendingEligibleReleaseDates = (): string =>
  releasedBetweenRollingYears(3);

/** Contemporary chart for “top by rating” hubs — avoids retro catalogue flooding the desk. */
export const topRatedEligibleReleaseDates = (): string =>
  releasedBetweenRollingYears(6);

/**
 * Upcoming rail: from tomorrow through the next N days (UTC), earliest ship dates first.
 */
export const upcomingReleaseDatesWindow = (daysAhead = 90): string => {
  const today = new Date();
  const start = new Date(today);
  start.setUTCDate(start.getUTCDate() + 1);
  const end = new Date(start);
  end.setUTCDate(end.getUTCDate() + Math.max(daysAhead - 1, 0));
  return `${formatRawgIsoUtc(start)},${formatRawgIsoUtc(end)}`;
};
