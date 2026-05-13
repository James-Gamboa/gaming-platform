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
      title: "JamesXP",
    };
  }

  const locale = localeParam as Locale;
  const messages = await getMessages(locale);

  return {
    title: messages.home.meta.title,
    description: messages.home.meta.description,
  };
};

const LocaleLayout = async ({
  children,
  params: _params,
}: LocaleLayoutProps) => {
  return <>{children}</>;
};

export default LocaleLayout;
