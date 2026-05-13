import type { Metadata } from "next";
import type { ReactNode } from "react";

import { getMessages } from "@/lang/getMessages";
import type { Locale } from "@/lang/locales";
import { locales } from "@/lang/locales";

type NewsLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export const generateMetadata = async ({
  params,
}: NewsLayoutProps): Promise<Metadata> => {
  const { locale: localeParam } = await params;
  if (!locales.includes(localeParam as Locale)) {
    return { title: "News" };
  }
  const locale = localeParam as Locale;
  const messages = await getMessages(locale);
  return {
    title: messages.news.meta.title,
    description: messages.news.meta.description,
  };
};

const NewsLayout = async ({ children }: NewsLayoutProps) => {
  return <>{children}</>;
};

export default NewsLayout;
