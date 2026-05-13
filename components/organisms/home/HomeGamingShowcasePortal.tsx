import { getDefaultProjectTiles } from "@/constants/default-project-tiles";
import { HOME_MEDIA } from "@/constants/home-media";
import type { getMessages } from "@/lang/getMessages";
import { mapRawgResultsToShowcaseTiles } from "@/lib/rawg/map-showcase-tiles";
import { fetchRawgGames } from "@/lib/rawg/rawg-fetch";
import type { Locale } from "@/lang/locales";

import { HomeGamingShowcaseSection } from "@/components/organisms/home/HomeGamingShowcaseSection";

export type HomeGamingShowcasePortalProps = {
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
};

export const HomeGamingShowcasePortal = async ({
  locale,
  messages,
}: HomeGamingShowcasePortalProps) => {
  const payload = await fetchRawgGames({ pageSize: 9, ordering: "-rating" });
  const results = payload?.results?.slice(0, 6) ?? [];
  const mapped = mapRawgResultsToShowcaseTiles(
    results,
    messages.home.showcase.a11y.tile,
  );
  let projectTiles = mapped.slice(0, 6);
  if (projectTiles.length < 6) {
    const defaults = getDefaultProjectTiles(messages.home.showcase.a11y.tile);
    const need = 6 - projectTiles.length;
    projectTiles = [...projectTiles, ...defaults.slice(0, need)];
  }

  return (
    <HomeGamingShowcaseSection
      locale={locale}
      projectTiles={projectTiles}
      copy={messages.home.showcase}
    />
  );
};
