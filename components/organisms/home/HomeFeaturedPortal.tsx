import type { getMessages } from "@/lang/getMessages";
import { sortGamesByHybridDiscoveryScore } from "@/lib/ranking/hybrid-discovery-score";
import {
  catalogListingExclusions,
  topRatedEligibleReleaseDates,
} from "@/lib/rawg/catalog-query-helpers";
import { fetchRawgGames } from "@/lib/rawg/rawg-fetch";
import {
  TOP_DESK_METACRITIC_RANGE,
  sliceMetacriticRankedGames,
} from "@/lib/rawg/top-games-metrics";

import { ScrollReveal } from "@/components/motion/scroll-reveal";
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
  const rankedPool = sliceMetacriticRankedGames(pool, 24);
  const ranked = sortGamesByHybridDiscoveryScore(rankedPool);
  const hero = ranked[0] ?? rankedPool[0] ?? pool[0];

  const dynamicSrc =
    hero?.background_image && hero.background_image.length > 0
      ? hero.background_image
      : (hero?.short_screenshots?.[0]?.image ?? null);

  return (
    <ScrollReveal className="w-full" y={40} duration={0.95}>
      <HomeFeaturedSpotlight
        imageAlt={messages.home.featured.imageAlt}
        imageSrc={dynamicSrc ?? undefined}
      />
    </ScrollReveal>
  );
};
