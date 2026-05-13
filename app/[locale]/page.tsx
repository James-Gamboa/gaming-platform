import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { HomePageTemplate } from "@/components/templates/HomePageTemplate";
import { getMessages } from "@/lang/getMessages";
import { parseLocaleParam } from "@/lang/locales";
import { buildRouteMetadata } from "@/lib/metadata/build-route-metadata";
import {
  parseGenreIdParam,
  parseNewReleasesFilter,
} from "@/lib/rawg/new-releases-filters";

type LocalePageProps = {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export const generateMetadata = async ({
  params,
}: LocalePageProps): Promise<Metadata> => {
  const { locale: raw } = await params;
  const locale = parseLocaleParam(raw);
  if (!locale) {
    return { title: "JamesXP" };
  }
  const messages = await getMessages(locale);
  return buildRouteMetadata({
    locale,
    path: `/${locale}`,
    title: messages.seo.pages.home.title,
    description: messages.seo.pages.home.description,
  });
};

const LocalePage = async ({ params, searchParams }: LocalePageProps) => {
  const { locale: localeCandidate } = await params;
  const locale = parseLocaleParam(localeCandidate);
  if (!locale) {
    notFound();
  }
  const messages = await getMessages(locale);
  const sp = (await searchParams) ?? {};
  const releasesFilter = parseNewReleasesFilter(sp.releases);
  const releasesGenreId = parseGenreIdParam(sp.genre);

  return (
    <HomePageTemplate
      locale={locale}
      messages={messages}
      releasesFilter={releasesFilter}
      releasesGenreId={releasesGenreId}
    />
  );
};

export default LocalePage;
