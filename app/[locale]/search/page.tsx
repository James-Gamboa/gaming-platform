import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SearchPageTemplate } from "@/components/templates/SearchPageTemplate";
import { getMessages } from "@/lang/getMessages";
import { parseLocaleParam } from "@/lang/locales";
import { buildRouteMetadata } from "@/lib/metadata/build-route-metadata";
import { searchPlatformCatalog } from "@/lib/rawg/rawg-catalog-search";
import { parseSearchQueryParam } from "@/lib/search/parse-search-query";
import { SEARCH_PAGE_QUERY_PARAM } from "@/lib/search/search-url";

type SearchPageProps = {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export const generateMetadata = async ({
  params,
  searchParams,
}: SearchPageProps): Promise<Metadata> => {
  const { locale: raw } = await params;
  const locale = parseLocaleParam(raw);
  if (!locale) {
    return { title: "Jamesplay" };
  }

  const messages = await getMessages(locale);
  const sp = (await searchParams) ?? {};
  const query = parseSearchQueryParam(sp[SEARCH_PAGE_QUERY_PARAM]);

  const title = query
    ? `${query} — ${messages.common.searchPage.meta.title}`
    : messages.common.searchPage.meta.title;

  return buildRouteMetadata({
    locale,
    path: query
      ? `/${locale}/search?${SEARCH_PAGE_QUERY_PARAM}=${encodeURIComponent(query)}`
      : `/${locale}/search`,
    title,
    description: messages.common.searchPage.meta.description,
  });
};

const SearchPage = async ({ params, searchParams }: SearchPageProps) => {
  const { locale: localeCandidate } = await params;
  const locale = parseLocaleParam(localeCandidate);
  if (!locale) {
    notFound();
  }

  const messages = await getMessages(locale);
  const sp = (await searchParams) ?? {};
  const initialQuery = parseSearchQueryParam(sp[SEARCH_PAGE_QUERY_PARAM]);
  const initialPayload = await searchPlatformCatalog(initialQuery);

  return (
    <SearchPageTemplate
      locale={locale}
      messages={messages}
      initialQuery={initialQuery}
      initialPayload={initialPayload}
    />
  );
};

export default SearchPage;
