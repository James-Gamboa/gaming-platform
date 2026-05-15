import type { getMessages } from "@/lang/getMessages";
import {
  catalogListingExclusions,
  topRatedEligibleReleaseDates,
} from "@/lib/rawg/catalog-query-helpers";
import { fetchRawgGames } from "@/lib/rawg/rawg-fetch";
import {
  TOP_DESK_METACRITIC_RANGE,
  sliceMetacriticRankedGames,
} from "@/lib/rawg/top-games-metrics";

import { HomeFeaturedSpotlight } from "@/components/organisms/home/HomeFeaturedSpotlight";

export type HomeFeaturedPortalProps = {
  messages: Awaited<ReturnType<typeof getMessages>>;
};

export const HomeFeaturedPortal = async ({
  messages,
}: HomeFeaturedPortalProps) => {
  const payload = await fetchRawgGames({
    pageSize: 24,
    ordering: "-metacritic",
    metacritic: TOP_DESK_METACRITIC_RANGE,
    dates: topRatedEligibleReleaseDates(),
    ...catalogListingExclusions(),
  });

  const pool = payload?.results ?? [];
  const ranked = sliceMetacriticRankedGames(pool, 12);
  const hero = ranked[0] ?? pool[0];

  const dynamicSrc =
    hero?.background_image && hero.background_image.length > 0
      ? hero.background_image
      : (hero?.short_screenshots?.[0]?.image ?? null);

  return (
    <HomeFeaturedSpotlight
      imageAlt={messages.home.featured.imageAlt}
      imageSrc={dynamicSrc ?? undefined}
    />
  );
};
