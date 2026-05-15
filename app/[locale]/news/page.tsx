import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { NewsPageTemplate } from "@/components/templates/NewsPageTemplate";
import { getMessages } from "@/lang/getMessages";
import { parseLocaleParam } from "@/lang/locales";
import { buildGamePath } from "@/lib/game-paths";
import { buildRouteMetadata } from "@/lib/metadata/build-route-metadata";
import type { Locale } from "@/lang/locales";
import {
  filterNewsArticles,
  parseNewsCategory,
  parseNewsPageNumber,
  parseNewsQuery,
} from "@/lib/news-feed";
import { fetchRawgGames } from "@/lib/rawg/rawg-fetch";
import {
  DEFAULT_STEAM_NEWS_APP_IDS,
  fetchMergedSteamAppNewsArticles,
} from "@/lib/steam-app-news";

const PAGE_SIZE = 9;

type NewsRailGame = {
  id: string;
  title: string;
  coverSrc: string;
  href: string;
};

const mapRailGames = (
  results: {
    id: number;
    name: string;
    slug: string;
    background_image: string | null;
  }[],
  locale: Locale,
): NewsRailGame[] => {
  return results.map((game) => {
    const slug = game.slug || String(game.id);
    return {
      id: String(game.id),
      title: game.name,
      coverSrc:
        game.background_image && game.background_image.length > 0
          ? game.background_image
          : "",
      href: buildGamePath(locale, slug),
    };
  });
};

type NewsPageProps = {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export const generateMetadata = async ({
  params,
}: NewsPageProps): Promise<Metadata> => {
  const { locale: raw } = await params;
  const locale = parseLocaleParam(raw);
  if (!locale) {
    return { title: "JamesXP" };
  }
  const messages = await getMessages(locale);
  return buildRouteMetadata({
    locale,
    path: `/${locale}/news`,
    title: messages.seo.pages.news.title,
    description: messages.seo.pages.news.description,
  });
};

const NewsPage = async ({ params, searchParams }: NewsPageProps) => {
  const { locale: localeCandidate } = await params;
  const locale = parseLocaleParam(localeCandidate);
  if (!locale) {
    notFound();
  }
  const messages = await getMessages(locale);
  const sp = (await searchParams) ?? {};

  const query = parseNewsQuery(sp.q);
  const category = parseNewsCategory(sp.category);
  const pageRequested = parseNewsPageNumber(sp.page);

  const merged = await fetchMergedSteamAppNewsArticles({
    appIds: DEFAULT_STEAM_NEWS_APP_IDS,
    perApp: 6,
    maxItems: 120,
  });

  const filtered = filterNewsArticles(merged, { query, category });
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(pageRequested, totalPages);
  const start = (page - 1) * PAGE_SIZE;
  const pageSlice = filtered.slice(start, start + PAGE_SIZE);

  const featured = page === 1 && pageSlice.length > 0 ? pageSlice[0] : null;
  const articles = page === 1 && featured ? pageSlice.slice(1) : pageSlice;

  const railPayload = await fetchRawgGames({
    pageSize: 12,
    ordering: "-added",
  });
  const railGames = mapRailGames(
    railPayload?.results?.slice(0, 10) ?? [],
    locale,
  ).filter((g) => g.coverSrc.length > 0);

  return (
    <NewsPageTemplate
      locale={locale}
      messages={messages}
      featured={featured}
      articles={articles}
      railGames={railGames}
      query={query}
      category={category}
      page={page}
      totalPages={totalPages}
    />
  );
};

export default NewsPage;
