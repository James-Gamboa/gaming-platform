import { getDefaultTrendingGames } from "@/constants/default-trending-games";
import { HOME_MEDIA } from "@/constants/home-media";
import type { getMessages } from "@/lang/getMessages";
import { mapRawgResultsToTrendingCards } from "@/lib/rawg/map-trending-cards";
import {
  catalogListingExclusions,
  trendingEligibleReleaseDates,
} from "@/lib/rawg/catalog-query-helpers";
import { fetchRawgGames } from "@/lib/rawg/rawg-fetch";
import type { Locale } from "@/lang/locales";

import { HomeTrendingSection } from "@/components/organisms/home/HomeTrendingSection";

export type HomeTrendingPortalProps = {
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
};

export const HomeTrendingPortal = async ({
  locale,
  messages,
}: HomeTrendingPortalProps) => {
  const lang = locale === "es" ? "es" : "en";
  const payload = await fetchRawgGames({
    pageSize: 8,
    ordering: "-added",
    dates: trendingEligibleReleaseDates(),
    ...catalogListingExclusions(),
  });
  const results = payload?.results?.slice(0, 4) ?? [];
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
