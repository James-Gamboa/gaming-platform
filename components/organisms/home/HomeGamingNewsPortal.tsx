import {
  DEFAULT_STEAM_NEWS_APP_IDS,
  fetchMergedSteamAppNewsArticles,
} from "@/lib/steam-app-news";
import type { getMessages } from "@/lang/getMessages";
import type { Locale } from "@/lang/locales";

import { HomeGamingNewsSection } from "@/components/organisms/home/HomeGamingNewsSection";

export type HomeGamingNewsPortalProps = {
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
};

export const HomeGamingNewsPortal = async ({
  locale,
  messages,
}: HomeGamingNewsPortalProps) => {
  const articles = await fetchMergedSteamAppNewsArticles({
    appIds: DEFAULT_STEAM_NEWS_APP_IDS,
    perApp: 4,
    maxItems: 9,
  });

  return (
    <HomeGamingNewsSection
      locale={locale}
      articles={articles}
      copy={messages.home.gamingNews}
      tone="footer"
    />
  );
};
