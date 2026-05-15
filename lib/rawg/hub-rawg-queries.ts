import type { HubDeskSlug } from "@/types/hub-desk";

import {
  catalogListingExclusions,
  releasedBetweenRollingDays,
  trendingEligibleReleaseDates,
  topRatedEligibleReleaseDates,
} from "@/lib/rawg/catalog-query-helpers";
import { buildRawgQueryForNewReleasesFilter } from "./new-releases-filters";
import type { RawgGamesQuery } from "./rawg-fetch";
import { TOP_DESK_METACRITIC_RANGE } from "./top-games-metrics";

const HUB_PAGE_SIZE = 24;

/**
 * Maps each editorial hub to a RAWG `/games` query (ordering, filters, tags).
 * @see https://rawg.io/apidocs
 */
export const getHubRawgGamesQuery = (slug: HubDeskSlug): RawgGamesQuery => {
  const ex = catalogListingExclusions();

  if (slug === "trending") {
    return {
      pageSize: HUB_PAGE_SIZE,
      ordering: "-added",
      dates: trendingEligibleReleaseDates(),
      ...ex,
    };
  }

  if (slug === "topGames") {
    return {
      pageSize: 48,
      ordering: "-metacritic",
      metacritic: TOP_DESK_METACRITIC_RANGE,
      dates: topRatedEligibleReleaseDates(),
      ...ex,
    };
  }

  if (slug === "upcoming") {
    const q = buildRawgQueryForNewReleasesFilter({ filter: "upcoming" });
    return { ...q, pageSize: HUB_PAGE_SIZE, ...ex };
  }

  if (slug === "releases") {
    return {
      pageSize: HUB_PAGE_SIZE,
      ordering: "-released",
      dates: releasedBetweenRollingDays(120),
      ...ex,
    };
  }

  if (slug === "reviews") {
    return {
      pageSize: HUB_PAGE_SIZE,
      ordering: "-metacritic",
      metacritic: "70,100",
      dates: topRatedEligibleReleaseDates(),
      ...ex,
    };
  }

  if (slug === "esports") {
    return {
      pageSize: HUB_PAGE_SIZE,
      ordering: "-rating",
      tags: "7",
      dates: trendingEligibleReleaseDates(),
      ...ex,
    };
  }

  if (slug === "guides") {
    return {
      pageSize: HUB_PAGE_SIZE,
      ordering: "-rating",
      genres: "5",
      dates: topRatedEligibleReleaseDates(),
      ...ex,
    };
  }

  if (slug === "community") {
    return {
      pageSize: HUB_PAGE_SIZE,
      ordering: "-added",
      genres: "51",
      dates: trendingEligibleReleaseDates(),
      ...ex,
    };
  }

  return {
    pageSize: HUB_PAGE_SIZE,
    ordering: "-rating",
    dates: topRatedEligibleReleaseDates(),
    ...ex,
  };
};
