import { notFound } from "next/navigation";

import { HomePageTemplate } from "@/components/templates/HomePageTemplate";
import { getMessages } from "@/lang/getMessages";
import type { Locale } from "@/lang/locales";
import { locales } from "@/lang/locales";
import {
  parseGenreIdParam,
  parseNewReleasesFilter,
} from "@/lib/rawg/new-releases-filters";

type LocalePageProps = {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const LocalePage = async ({ params, searchParams }: LocalePageProps) => {
  const { locale: localeCandidate } = await params;

  if (!locales.includes(localeCandidate as Locale)) {
    notFound();
  }

  const locale = localeCandidate as Locale;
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
