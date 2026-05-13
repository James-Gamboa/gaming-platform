import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { HubDeskTemplate } from "@/components/templates/HubDeskTemplate";
import { getMessages } from "@/lang/getMessages";
import { parseLocaleParam } from "@/lang/locales";
import type { HubDeskSlug } from "@/types/hub-desk";

type HubParams = {
  params: Promise<{ locale: string }>;
};

export const createHubDeskExports = (slug: HubDeskSlug) => {
  const Page = async ({ params }: HubParams) => {
    const { locale: raw } = await params;
    const locale = parseLocaleParam(raw);
    if (!locale) {
      notFound();
    }
    const messages = await getMessages(locale);
    return <HubDeskTemplate locale={locale} messages={messages} slug={slug} />;
  };

  const generateMetadata = async ({ params }: HubParams): Promise<Metadata> => {
    const { locale: raw } = await params;
    const locale = parseLocaleParam(raw);
    if (!locale) {
      return { title: "JamesXP" };
    }
    const messages = await getMessages(locale);
    const hub = messages.hub[slug];
    return {
      title: hub.metaTitle,
      description: hub.metaDescription,
    };
  };

  return { Page, generateMetadata };
};
