import {
  filterGamesByPlaytimeBand,
  mergeExploreFiltersIntoQuery,
  type ExploreFilters,
} from "@/lib/explore-filters";
import { buildHubFeedBootstrap } from "@/lib/rawg/hub-feed-bootstrap";
import { getHubRawgGamesQuery } from "@/lib/rawg/hub-rawg-queries";
import { fetchRawgGames } from "@/lib/rawg/rawg-fetch";
import type { HubDeskSlug } from "@/types/hub-desk";
import type { RawgGameResult } from "@/types/rawg";

/** Games per carousel slide (matches hub grid density). */
export const HUB_CAROUSEL_SLIDE_SIZE = 24;

/** Maximum slides prefetched on the server (no client paging / no loading UI). */
export const HUB_CAROUSEL_MAX_SLIDES = 6;

const MAX_RAWG_PAGES = 12;

/**
 * Prefetch deduped catalog rows across several RAWG pages, then chunk into fixed-size slides.
 * All work runs on the server so the carousel can swap slides without async states.
 *
 * @returns `null` when the first RAWG request fails (missing key already handled upstream).
 */
export const fetchHubCarouselSlides = async (
  slug: HubDeskSlug,
  filters?: ExploreFilters,
): Promise<RawgGameResult[][] | null> => {
  const baseQuery = getHubRawgGamesQuery(slug);
  const query = filters
    ? mergeExploreFiltersIntoQuery(baseQuery, filters)
    : baseQuery;
  const seen = new Set<number>();
  const collected: RawgGameResult[] = [];
  const cap = HUB_CAROUSEL_MAX_SLIDES * HUB_CAROUSEL_SLIDE_SIZE;

  let rawgPage = 1;

  while (rawgPage <= MAX_RAWG_PAGES && collected.length < cap) {
    const payload = await fetchRawgGames({ ...query, page: rawgPage });
    if (!payload) {
      return rawgPage === 1 ? null : chunkIntoSlides(collected, cap);
    }

    const bootstrap = buildHubFeedBootstrap(slug, payload, rawgPage);
    const batch = [...bootstrap.primary, ...bootstrap.prefetchTail];

    if (batch.length === 0) {
      if (!bootstrap.hasRemoteMore) {
        break;
      }
      rawgPage += 1;
      continue;
    }

    for (const game of batch) {
      if (seen.has(game.id)) {
        continue;
      }
      seen.add(game.id);
      collected.push(game);
      if (collected.length >= cap) {
        break;
      }
    }

    if (!bootstrap.hasRemoteMore) {
      break;
    }

    rawgPage += 1;
  }

  const filtered = filters?.playtimeBand
    ? filterGamesByPlaytimeBand(collected, filters.playtimeBand)
    : collected;

  return chunkIntoSlides(filtered, cap);
};

const chunkIntoSlides = (
  collected: RawgGameResult[],
  cap: number,
): RawgGameResult[][] => {
  const capped = collected.slice(0, cap);
  const slides: RawgGameResult[][] = [];
  for (let i = 0; i < capped.length; i += HUB_CAROUSEL_SLIDE_SIZE) {
    slides.push(capped.slice(i, i + HUB_CAROUSEL_SLIDE_SIZE));
  }
  return slides;
};
