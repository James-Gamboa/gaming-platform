import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { GameDetailTemplate } from "@/components/templates/GameDetailTemplate";
import { getMessages } from "@/lang/getMessages";
import { parseLocaleParam } from "@/lang/locales";
import { buildGameDetailPageData } from "@/lib/game-detail-build";
import { buildRouteMetadata } from "@/lib/metadata/build-route-metadata";
import { fetchSteamCurrentPlayers } from "@/lib/live-sources/steam-current-players";
import {
  DEFAULT_STEAM_NEWS_APP_IDS,
  fetchMergedSteamAppNewsArticles,
} from "@/lib/steam-app-news";

type GamePageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

const filterRelatedNews = (
  articles: Awaited<ReturnType<typeof fetchMergedSteamAppNewsArticles>>,
  gameName: string,
) => {
  const token = gameName.split(/\s+/)[0]?.toLowerCase();
  if (!token || token.length < 3) {
    return articles.slice(0, 4);
  }
  const matched = articles.filter((a) => a.title.toLowerCase().includes(token));
  return (matched.length > 0 ? matched : articles).slice(0, 6);
};

export const generateMetadata = async ({
  params,
}: GamePageProps): Promise<Metadata> => {
  const { locale: rawLocale, slug } = await params;
  const locale = parseLocaleParam(rawLocale);
  if (!locale) {
    return { title: "Jamesplay" };
  }

  const messages = await getMessages(locale);
  const data = await buildGameDetailPageData(slug, locale, messages, []);
  if (!data) {
    return { title: "Jamesplay" };
  }

  const description =
    data.overviewText.slice(0, 160) ||
    messages.game.meta.descriptionFallback.replace("{name}", data.game.name);

  const path = `/${locale}/game/${encodeURIComponent(data.game.slug)}`;
  const ogImage = data.heroBackground ?? "/icon.svg";

  return buildRouteMetadata({
    locale,
    path,
    title: `${data.game.name} — Jamesplay`,
    description,
    ogImagePath: ogImage,
  });
};

const GamePage = async ({ params }: GamePageProps) => {
  const { locale: rawLocale, slug } = await params;
  const locale = parseLocaleParam(rawLocale);
  if (!locale) {
    notFound();
  }

  const messages = await getMessages(locale);
  const news = await fetchMergedSteamAppNewsArticles({
    appIds: DEFAULT_STEAM_NEWS_APP_IDS,
  });
  const data = await buildGameDetailPageData(slug, locale, messages, []);

  if (!data) {
    notFound();
  }

  const relatedNews = filterRelatedNews(news, data.game.name);
  const steamCurrentPlayers = await fetchSteamCurrentPlayers(
    data.game.steam_app_id,
  );

  return (
    <GameDetailTemplate
      locale={locale}
      data={{ ...data, relatedNews, steamCurrentPlayers }}
      messages={messages}
    />
  );
};

export default GamePage;
