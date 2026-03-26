import type { Metadata } from "next";
import type { ReactNode } from "react";

import { getMessages } from "@/lang/getMessages";
import type { Locale } from "@/lang/locales";
import { locales } from "@/lang/locales";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale: localeParam } = await params;

  if (!locales.includes(localeParam as Locale)) {
    return {
      title: "Gaming Platform",
    };
  }

  const locale = localeParam as Locale;
  const messages = await getMessages(locale);

  return {
    title: messages.home.title,
    description: messages.home.subtitle,
  };
};

const LocaleLayout = async ({
  children,
  params: _params,
}: LocaleLayoutProps) => {
  return <>{children}</>;
};

export default LocaleLayout;
