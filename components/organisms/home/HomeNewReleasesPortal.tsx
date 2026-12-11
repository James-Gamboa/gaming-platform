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
import { rankCatalogGames } from "@/lib/rawg/ranked-catalog";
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

const NEW_RELEASES_WIDE_MAX_PAGES = 5;
/** Minimum relevance (0..1) before a game leads the rail; relaxes below minResults. */
const NEW_RELEASES_MIN_SCORE = 0.08;
const NEW_RELEASES_MIN_RESULTS = 12;

const withCoverArt =(games: RawgGameResult[]): RawgGameResult[] =>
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
  /** The recent window is fetched wide (5 x 40) so relevance ranking has a real pool. */
  const raw = withCoverArt(
    await fetchAllRawgGames(query, {
      maxPages: filter === "last14" ? NEW_RELEASES_WIDE_MAX_PAGES : 3,
    }),
  );

  if (filter === "last14") {
    const inWindow = raw.filter((game) =>
      isReleasedInRollingDayWindow(
        game.released,
        NEW_RELEASES_RECENT_SHIP_DAY_WINDOW,
      ),
    );
    if (inWindow.length > 0) {
      return rankCatalogGames(inWindow, {
        minScore: NEW_RELEASES_MIN_SCORE,
        minResults: NEW_RELEASES_MIN_RESULTS,
      });
    }
    /** Soften to ~90 days when the 14-day IGDB window is sparse. */
    const soft = await fetchRawgGames({
      pageSize: 40,
      ordering: "-released",
      dates: releasedBetweenRollingDays(90),
      excludeAdditions: true,
      excludeParents: true,
    });
    return rankCatalogGames(withCoverArt(soft?.results ?? []), {
      minScore: NEW_RELEASES_MIN_SCORE,
      minResults: NEW_RELEASES_MIN_RESULTS,
    });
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
