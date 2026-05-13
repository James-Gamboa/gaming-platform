import type { getMessages } from "@/lang/getMessages";
import { fetchRawgGames } from "@/lib/rawg/rawg-fetch";

import { HomeFeaturedSpotlight } from "@/components/organisms/home/HomeFeaturedSpotlight";

export type HomeFeaturedPortalProps = {
  messages: Awaited<ReturnType<typeof getMessages>>;
};

export const HomeFeaturedPortal = async ({
  messages,
}: HomeFeaturedPortalProps) => {
  const payload = await fetchRawgGames({ pageSize: 1, ordering: "-rating" });
  const hero = payload?.results?.[0];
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
