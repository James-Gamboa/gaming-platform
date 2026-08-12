import type { HubDeskSlug } from "@/types/hub-desk";

import {
  catalogListingExclusions,
  releasedBetweenRollingDays,
} from "@/lib/rawg/catalog-query-helpers";
import { buildRawgQueryForNewReleasesFilter } from "./new-releases-filters";
import type { RawgGamesQuery } from "./rawg-fetch";

const HUB_PAGE_SIZE = 24;

/**
 * Maps each discovery hub to an IGDB-backed catalog query.
 * Esports / community desks were removed — legacy slugs fall through to trends.
 */
export const getHubRawgGamesQuery = (slug: HubDeskSlug): RawgGamesQuery => {
  const ex = catalogListingExclusions();

  if (slug === "trending" || slug === "esports" || slug === "community") {
    return {
      pageSize: HUB_PAGE_SIZE,
      /** IGDB `hypes` — no past-only date clamp so unreleased heat stays visible. */
      ordering: "-added",
      ...ex,
    };
  }

  if (slug === "topGames" || slug === "reviews" || slug === "guides") {
    return {
      pageSize: 48,
      /** All-time user score (IGDB `total_rating`) — classics included. */
      ordering: "-rating",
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

  return {
    pageSize: HUB_PAGE_SIZE,
    ordering: "-added",
    ...ex,
  };
};
