import { getDefaultNewReleaseGames } from "@/constants/default-new-release-games";
import { HOME_MEDIA } from "@/constants/home-media";
import type { getMessages } from "@/lang/getMessages";
import { isReleasedInRollingDayWindow } from "@/lib/rawg/catalog-query-helpers";
import { chunkNewReleaseCards } from "@/lib/rawg/chunk-new-release-cards";
import { fetchAllRawgGames } from "@/lib/rawg/fetch-all-rawg-games";
import {
  NEW_RELEASES_RECENT_SHIP_DAY_WINDOW,
  buildRawgQueryForNewReleasesFilter,
  type NewReleasesFilterValue,
} from "@/lib/rawg/new-releases-filters";
import { mapRawgResultsToNewReleaseCards } from "@/lib/rawg/map-new-release-cards";
import { fetchRawgGenres } from "@/lib/rawg/rawg-fetch";
import type { Locale } from "@/lang/locales";

import { HomeNewReleasesSection } from "@/components/organisms/home/HomeNewReleasesSection";

export type HomeNewReleasesPortalProps = {
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
  filter: NewReleasesFilterValue;
  genreId?: number;
};

export const HomeNewReleasesPortal = async ({
  locale,
  messages,
  filter,
  genreId,
}: HomeNewReleasesPortalProps) => {
  const lang = locale === "es" ? "es" : "en";
  const query = buildRawgQueryForNewReleasesFilter({ filter, genreId });
  const raw = await fetchAllRawgGames(query);
  const filtered =
    filter === "last14"
      ? raw.filter((game) =>
          isReleasedInRollingDayWindow(
            game.released,
            NEW_RELEASES_RECENT_SHIP_DAY_WINDOW,
          ),
        )
      : raw;
  const totalGameCount = filtered.length;
  const fallbackCover = HOME_MEDIA.projects[0];
  const allGames =
    filtered.length > 0
      ? mapRawgResultsToNewReleaseCards(
          filtered,
          lang,
          fallbackCover,
          messages.home.newReleases.a11y.cardImage,
          filter,
        )
      : getDefaultNewReleaseGames(
          locale,
          messages.home.newReleases.a11y.cardImage,
        );
  const slides = chunkNewReleaseCards(allGames);
  const resolvedTotal = filtered.length > 0 ? totalGameCount : allGames.length;

  const genresPayload = await fetchRawgGenres(40);
  const genres =
    genresPayload?.results
      ?.slice()
      .sort((a, b) => (b.games_count ?? 0) - (a.games_count ?? 0))
      .slice(0, 24)
      .map((g) => ({ id: g.id, name: g.name })) ?? [];

  return (
    <HomeNewReleasesSection
      locale={locale}
      slides={slides}
      totalGameCount={resolvedTotal}
      genres={genres}
      currentFilter={filter}
      currentGenreId={genreId}
      copy={messages.home.newReleases}
    />
  );
};
