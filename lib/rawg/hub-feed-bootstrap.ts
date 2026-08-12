import { sortGamesByHybridDiscoveryScore } from "@/lib/ranking/hybrid-discovery-score";
import { sliceMetacriticRankedGames } from "@/lib/rawg/top-games-metrics";
import type { HubDeskSlug } from "@/types/hub-desk";
import type { RawgGameResult, RawgGamesListResponse } from "@/types/rawg";

export type HubFeedBootstrap = {
  /** First visible slice for this IGDB page */
  primary: RawgGameResult[];
  /** Remaining hybrid-ranked rows from the same IGDB response (topGames only) */
  prefetchTail: RawgGameResult[];
  /** Following IGDB `page` query value after this response */
  nextRawgPage: number;
  /** Whether IGDB reports another `/games` page via `next` */
  hasRemoteMore: boolean;
};

const partitionTopGamesHybridSlices = (
  payload: RawgGamesListResponse,
): { primary: RawgGameResult[]; prefetchTail: RawgGameResult[] } => {
  const pool = sliceMetacriticRankedGames(payload.results ?? [], 48);
  const sorted = sortGamesByHybridDiscoveryScore(pool);
  return {
    primary: sorted.slice(0, 24),
    prefetchTail: sorted.slice(24, 48),
  };
};

/**
 * Normalizes one IGDB `/games` page into UI slices + pagination hints for hub feeds.
 */
export const buildHubFeedBootstrap = (
  slug: HubDeskSlug,
  payload: RawgGamesListResponse,
  requestedRawgPage: number,
): HubFeedBootstrap => {
  const hasRemoteMore = Boolean(payload.next);
  const nextRawgPage = requestedRawgPage + 1;

  if (slug === "topGames") {
    const { primary, prefetchTail } = partitionTopGamesHybridSlices(payload);
    return { primary, prefetchTail, nextRawgPage, hasRemoteMore };
  }

  return {
    primary: payload.results ?? [],
    prefetchTail: [],
    nextRawgPage,
    hasRemoteMore,
  };
};
