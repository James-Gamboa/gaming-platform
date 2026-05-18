import { getDefaultNewReleaseGames } from "@/constants/default-new-release-games";
import { HOME_MEDIA } from "@/constants/home-media";
import type { getMessages } from "@/lang/getMessages";
import { isReleasedInRollingDayWindow } from "@/lib/rawg/catalog-query-helpers";
import {
  NEW_RELEASES_RECENT_SHIP_DAY_WINDOW,
  buildRawgQueryForNewReleasesFilter,
  type NewReleasesFilterValue,
} from "@/lib/rawg/new-releases-filters";
import { mapRawgResultsToNewReleaseCards } from "@/lib/rawg/map-new-release-cards";
import { fetchRawgGames, fetchRawgGenres } from "@/lib/rawg/rawg-fetch";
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
  const payload = await fetchRawgGames(query);
  const raw = payload?.results ?? [];
  const filtered =
    filter === "last14"
      ? raw.filter((game) =>
          isReleasedInRollingDayWindow(
            game.released,
            NEW_RELEASES_RECENT_SHIP_DAY_WINDOW,
          ),
        )
      : raw;
  const results = filtered.slice(0, 8);
  const fallbackCover = HOME_MEDIA.projects[0];
  const games =
    results.length > 0
      ? mapRawgResultsToNewReleaseCards(
          results,
          lang,
          fallbackCover,
          messages.home.newReleases.a11y.cardImage,
          filter,
        )
      : getDefaultNewReleaseGames(
          locale,
          messages.home.newReleases.a11y.cardImage,
        );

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
      games={games}
      genres={genres}
      currentFilter={filter}
      currentGenreId={genreId}
      copy={messages.home.newReleases}
    />
  );
};
