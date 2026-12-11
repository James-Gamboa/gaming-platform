import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ExplorePortalTemplate } from "@/components/templates/ExplorePortalTemplate";
import { getMessages } from "@/lang/getMessages";
import { parseLocaleParam } from "@/lang/locales";
import { buildRouteMetadata } from "@/lib/metadata/build-route-metadata";
import { parseExploreDesk, type ExploreDesk } from "@/lib/explore-desk";
import { parseExploreFiltersForDesk } from "@/lib/explore-filters";

type ExplorePageProps = {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const deskMetaPath = (
  messages: Awaited<ReturnType<typeof getMessages>>,
  desk: ExploreDesk,
) => {
  const block = messages.explore.meta.desks as Record<
    string,
    { title: string; description: string }
  >;
  return block[desk] ?? messages.explore.meta.default;
};

export const generateMetadata = async ({
  params,
  searchParams,
}: ExplorePageProps): Promise<Metadata> => {
  const { locale: raw } = await params;
  const locale = parseLocaleParam(raw);
  if (!locale) {
    return { title: "Jamesplay" };
  }
  const messages = await getMessages(locale);
  const sp = (await searchParams) ?? {};
  const desk = parseExploreDesk(sp.desk);
  const meta = deskMetaPath(messages, desk);
  const path = `/${locale}/explore?desk=${encodeURIComponent(desk)}`;

  return buildRouteMetadata({
    locale,
    path,
    title: meta.title,
    description: meta.description,
  });
};

const ExplorePage = async ({ params, searchParams }: ExplorePageProps) => {
  const { locale: localeCandidate } = await params;
  const locale = parseLocaleParam(localeCandidate);
  if (!locale) {
    notFound();
  }
  const messages = await getMessages(locale);
  const sp = (await searchParams) ?? {};
  const desk = parseExploreDesk(sp.desk);
  const filters = parseExploreFiltersForDesk(desk, sp);

  return (
    <ExplorePortalTemplate
      locale={locale}
      messages={messages}
      desk={desk}
      filters={filters}
    />
  );
};

export default ExplorePage;
