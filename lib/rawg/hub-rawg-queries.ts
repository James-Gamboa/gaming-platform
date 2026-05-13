import type { HubDeskSlug } from "@/types/hub-desk";

import { buildRawgQueryForNewReleasesFilter } from "./new-releases-filters";
import type { RawgGamesQuery } from "./rawg-fetch";

const HUB_PAGE_SIZE = 24;

const formatIsoDate = (d: Date) => d.toISOString().slice(0, 10);

const hubExclusions = (): Pick<
  RawgGamesQuery,
  "excludeAdditions" | "excludeParents"
> => ({
  excludeAdditions: true,
  excludeParents: true,
});

/**
 * Maps each editorial hub to a RAWG `/games` query (ordering, filters, tags).
 * @see https://rawg.io/apidocs
 */
export const getHubRawgGamesQuery = (slug: HubDeskSlug): RawgGamesQuery => {
  const ex = hubExclusions();

  if (slug === "trending") {
    return { pageSize: HUB_PAGE_SIZE, ordering: "-added", ...ex };
  }

  if (slug === "topGames") {
    return { pageSize: HUB_PAGE_SIZE, ordering: "-rating", ...ex };
  }

  if (slug === "upcoming") {
    const q = buildRawgQueryForNewReleasesFilter({ filter: "upcoming" });
    return { ...q, pageSize: HUB_PAGE_SIZE, ...ex };
  }

  if (slug === "releases") {
    const today = new Date();
    const end = formatIsoDate(today);
    const start = new Date(today);
    start.setUTCDate(start.getUTCDate() - 120);
    return {
      pageSize: HUB_PAGE_SIZE,
      ordering: "-released",
      dates: `${formatIsoDate(start)},${end}`,
      ...ex,
    };
  }

  if (slug === "reviews") {
    return {
      pageSize: HUB_PAGE_SIZE,
      ordering: "-metacritic",
      metacritic: "70,100",
      ...ex,
    };
  }

  if (slug === "esports") {
    return {
      pageSize: HUB_PAGE_SIZE,
      ordering: "-rating",
      tags: "7",
      ...ex,
    };
  }

  if (slug === "guides") {
    return {
      pageSize: HUB_PAGE_SIZE,
      ordering: "-rating",
      genres: "5",
      ...ex,
    };
  }

  if (slug === "community") {
    return {
      pageSize: HUB_PAGE_SIZE,
      ordering: "-added",
      genres: "51",
      ...ex,
    };
  }

  return { pageSize: HUB_PAGE_SIZE, ordering: "-rating", ...ex };
};
