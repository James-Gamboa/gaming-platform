import { HOME_MEDIA } from "@/constants/home-media";
import type { getMessages } from "@/lang/getMessages";
import {
  catalogListingExclusions,
  formatRawgIsoUtc,
  upcomingReleaseDatesWindow,
} from "@/lib/rawg/catalog-query-helpers";
import { mapRawgResultsToUpcomingCards } from "@/lib/rawg/map-upcoming-cards";
import { rankCatalogGames } from "@/lib/rawg/ranked-catalog";
import { fetchRawgGames } from "@/lib/rawg/rawg-fetch";
import type { Locale } from "@/lang/locales";
import type { RawgGameResult } from "@/types/rawg";

import { HomeUpcomingSection } from "@/components/organisms/home/HomeUpcomingSection";

export type HomeUpcomingPortalProps = {
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
};

const UPCOMING_CARD_COUNT = 4;
/** Wide candidate pool (IGDB caps a page at 50) so anticipation ranking has choice. */
const UPCOMING_FETCH_SIZE = 50;
const UPCOMING_MIN_SCORE = 0.05;
const UPCOMING_WINDOW_DAYS = 90;

const withCoverArt = (games: RawgGameResult[]): RawgGameResult[] =>
  games.filter(
    (game) =>
      Boolean(game.background_image?.trim()) ||
      (game.short_screenshots?.length ?? 0) > 0,
  );

const byReleaseDate = (a: RawgGameResult, b: RawgGameResult): number =>
  (a.released ?? "9999-12-31").localeCompare(b.released ?? "9999-12-31");

const rankUpcoming = (pool: RawgGameResult[]): Promise<RawgGameResult[]> =>
  /** Most anticipated first (want-to-play + hypes). */
  rankCatalogGames(pool, {
    mode: "upcoming",
    minScore: UPCOMING_MIN_SCORE,
    minResults: UPCOMING_CARD_COUNT,
  });

/**
 * Near-term releases (90 days) always take priority. The broader 2-year pool only
 * fills slots the primary pool cannot, so far-future games never displace them.
 */
const pickUpcoming = async (): Promise<RawgGameResult[]> => {
  const exclusions = catalogListingExclusions();

  const primary = await fetchRawgGames({
    pageSize: UPCOMING_FETCH_SIZE,
    ordering: "released",
    dates: upcomingReleaseDatesWindow(UPCOMING_WINDOW_DAYS),
    ...exclusions,
  });

  const picked = (await rankUpcoming(withCoverArt(primary?.results ?? []))).slice(
    0,
    UPCOMING_CARD_COUNT,
  );
  if (picked.length >= UPCOMING_CARD_COUNT) {
    return picked;
  }

  /** Broader upcoming list if the 90-day window is sparse. */
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
  const far = new Date(tomorrow);
  far.setUTCFullYear(far.getUTCFullYear() + 2);

  const fallback = await fetchRawgGames({
    pageSize: UPCOMING_FETCH_SIZE,
    ordering: "released",
    dates: `${formatRawgIsoUtc(tomorrow)},${formatRawgIsoUtc(far)}`,
    ...exclusions,
  });

  const pickedIds = new Set(picked.map((game) => game.id));
  const extra = (
    await rankUpcoming(
      withCoverArt(fallback?.results ?? []).filter(
        (game) => !pickedIds.has(game.id),
      ),
    )
  ).slice(0, UPCOMING_CARD_COUNT - picked.length);

  return [...picked, ...extra];
};

export const HomeUpcomingPortal = async ({
  locale,
  messages,
}: HomeUpcomingPortalProps) => {
  /** Shown by release date. */
  const results = (await pickUpcoming()).toSorted(byReleaseDate);
  const fallbackCover = HOME_MEDIA.trending[0];
  const copy = messages.home.upcoming;

  if (results.length === 0) {
    return null;
  }

  const games = mapRawgResultsToUpcomingCards(
    results,
    locale,
    fallbackCover,
    copy.a11y.cardImage,
    copy.tba,
  );

  return (
    <HomeUpcomingSection
      games={games}
      copy={copy}
      seeAllHref={`/${locale}?releases=upcoming#new-releases`}
    />
  );
};
