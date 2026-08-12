import { HOME_MEDIA } from "@/constants/home-media";
import type { getMessages } from "@/lang/getMessages";
import {
  isReleasedInRollingDayWindow,
  releasedBetweenRollingDays,
} from "@/lib/rawg/catalog-query-helpers";
import { chunkNewReleaseCards } from "@/lib/rawg/chunk-new-release-cards";
import { fetchAllRawgGames } from "@/lib/rawg/fetch-all-rawg-games";
import {
  NEW_RELEASES_RECENT_SHIP_DAY_WINDOW,
  buildRawgQueryForNewReleasesFilter,
  type NewReleasesFilterValue,
} from "@/lib/rawg/new-releases-filters";
import { mapRawgResultsToNewReleaseCards } from "@/lib/rawg/map-new-release-cards";
import {
  fetchRawgGames,
  fetchRawgGenres,
  hasCatalogCredentials,
} from "@/lib/rawg/rawg-fetch";
import type { Locale } from "@/lang/locales";
import type { RawgGameResult } from "@/types/rawg";

import { HomeNewReleasesSection } from "@/components/organisms/home/HomeNewReleasesSection";

export type HomeNewReleasesPortalProps = {
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
  filter: NewReleasesFilterValue;
  genreId?: number;
};

const withCoverArt = (games: RawgGameResult[]): RawgGameResult[] =>
  games.filter(
    (game) =>
      Boolean(game.background_image?.trim()) ||
      (game.short_screenshots?.length ?? 0) > 0,
  );

const loadCatalogGames = async (
  filter: NewReleasesFilterValue,
  genreId?: number,
): Promise<RawgGameResult[]> => {
  const query = buildRawgQueryForNewReleasesFilter({ filter, genreId });
  let raw = withCoverArt(await fetchAllRawgGames(query, { maxPages: 3 }));

  if (filter === "last14") {
    const inWindow = raw.filter((game) =>
      isReleasedInRollingDayWindow(
        game.released,
        NEW_RELEASES_RECENT_SHIP_DAY_WINDOW,
      ),
    );
    if (inWindow.length > 0) {
      return inWindow;
    }
    /** Soften to ~90 days when the 14-day IGDB window is sparse. */
    const soft = await fetchRawgGames({
      pageSize: 40,
      ordering: "-released",
      dates: releasedBetweenRollingDays(90),
      excludeAdditions: true,
      excludeParents: true,
    });
    return withCoverArt(soft?.results ?? []);
  }

  return raw;
};

export const HomeNewReleasesPortal = async ({
  locale,
  messages,
  filter,
  genreId,
}: HomeNewReleasesPortalProps) => {
  const lang = locale === "es" ? "es" : "en";
  const credentialsOk = hasCatalogCredentials();
  const filtered = credentialsOk ? await loadCatalogGames(filter, genreId) : [];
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
      : [];

  const slides = chunkNewReleaseCards(allGames);
  const genresPayload = credentialsOk ? await fetchRawgGenres(40) : null;
  const genres =
    genresPayload?.results
      ?.slice()
      .sort((a, b) => a.name.localeCompare(b.name))
      .slice(0, 24)
      .map((g) => ({ id: g.id, name: g.name })) ?? [];

  return (
    <HomeNewReleasesSection
      locale={locale}
      slides={slides}
      totalGameCount={allGames.length}
      genres={genres}
      currentFilter={filter}
      currentGenreId={genreId}
      copy={messages.home.newReleases}
    />
  );
};
