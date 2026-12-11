import { HomeDealsSection } from "@/components/organisms/home/HomeDealsSection";
import { HomeFreeGamesSection } from "@/components/organisms/home/HomeFreeGamesSection";
import { HomeLiveTwitchSection } from "@/components/organisms/home/HomeLiveTwitchSection";
import type { getMessages } from "@/lang/getMessages";
import type { Locale } from "@/lang/locales";
import { fetchCheapSharkDeals } from "@/lib/live-sources/cheapshark-deals";
import { fetchEpicFreeGames } from "@/lib/live-sources/epic-free-games";
import { fetchTwitchTopGames } from "@/lib/live-sources/twitch-top-games";

export type HomeLiveSourcesPortalProps = {
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
};

/**
 * Container for the third-party "wire" sections. Each source degrades to an
 * empty list on failure, and its section then renders nothing.
 */
export const HomeLiveSourcesPortal = async ({
  locale,
  messages,
}: HomeLiveSourcesPortalProps) => {
  const [twitchGames, freeGames, deals] = await Promise.all([
    fetchTwitchTopGames(12),
    fetchEpicFreeGames(),
    fetchCheapSharkDeals(12),
  ]);
  const { liveTwitch, freeGames: freeCopy, deals: dealsCopy } = messages.home;

  return (
    <>
      <HomeLiveTwitchSection
        locale={locale}
        games={twitchGames}
        copy={liveTwitch}
      />
      <HomeFreeGamesSection locale={locale} games={freeGames} copy={freeCopy} />
      <HomeDealsSection locale={locale} deals={deals} copy={dealsCopy} />
    </>
  );
};
