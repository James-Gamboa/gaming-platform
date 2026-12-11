import { getDefaultTrendingGames } from "@/constants/default-trending-games";
import { HOME_MEDIA } from "@/constants/home-media";
import type { getMessages } from "@/lang/getMessages";
import { mapRawgResultsToTrendingCards } from "@/lib/rawg/map-trending-cards";
import { catalogListingExclusions } from "@/lib/rawg/catalog-query-helpers";
import {
  dedupeGamesById,
  fetchTrendingCandidates,
  rankCatalogGames,
} from "@/lib/rawg/ranked-catalog";
import { fetchRawgGames } from "@/lib/rawg/rawg-fetch";
import type { Locale } from "@/lang/locales";
import type { RawgGameResult } from "@/types/rawg";

import { HomeTrendingSection } from "@/components/organisms/home/HomeTrendingSection";

export type HomeTrendingPortalProps = {
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
};

const TRENDING_CARD_COUNT = 4;
const TRENDING_FETCH_SIZE = 40;
const TRENDING_MIN_SCORE = 0.1;

const withCoverArt = (games: RawgGameResult[]): RawgGameResult[] =>
  games.filter(
    (game) =>
      Boolean(game.background_image?.trim()) ||
      (game.short_screenshots?.length ?? 0) > 0,
  );

const fetchTrendingPool = async (): Promise<RawgGameResult[]> => {
  const exclusions = catalogListingExclusions();

  /** Hyped + most-rated candidates (hypes not required), ranked by relevance. */
  const pool = withCoverArt(await fetchTrendingCandidates(TRENDING_FETCH_SIZE));
  const rank = (games: RawgGameResult[]) =>
    rankCatalogGames(games, {
      minScore: TRENDING_MIN_SCORE,
      minResults: TRENDING_CARD_COUNT,
    });

  if (pool.length >= TRENDING_CARD_COUNT) {
    return rank(pool);
  }

  /** Broader momentum list if the dated window is sparse. */
  const fallback = await fetchRawgGames({
    pageSize: TRENDING_FETCH_SIZE,
    ordering: "-added",
    ...exclusions,
  });

  return rank(
    dedupeGamesById([...pool, ...withCoverArt(fallback?.results ?? [])]),
  );
};

export const HomeTrendingPortal = async ({
  locale,
  messages,
}: HomeTrendingPortalProps) => {
  const lang = locale === "es" ? "es" : "en";
  const pool = await fetchTrendingPool();
  const results = pool.slice(0, TRENDING_CARD_COUNT);
  const fallbackCover = HOME_MEDIA.trending[0];
  const metricsCopy = {
    metacritic: messages.hubCommon.metacritic,
    playtimeMain: messages.hubCommon.playtimeMain,
    playtimeExtras: messages.hubCommon.playtimeExtras,
    playtimeCompletionist: messages.hubCommon.playtimeCompletionist,
    community: messages.hubCommon.community,
  };
  const games =
    results.length > 0
      ? mapRawgResultsToTrendingCards(
          results,
          lang,
          fallbackCover,
          messages.home.trending.a11y.cardImage,
          metricsCopy,
        )
      : getDefaultTrendingGames(messages.home.trending.a11y.cardImage, lang);

  return (
    <HomeTrendingSection
      locale={locale}
      games={games}
      copy={messages.home.trending}
    />
  );
};
