import type { Metadata } from "next";
import type { ReactNode } from "react";

import { getMessages } from "@/lang/getMessages";
import { locales, parseLocaleParam } from "@/lang/locales";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export const generateStaticParams = () =>
  locales.map((locale) => ({ locale }));

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale: localeParam } = await params;
  const locale = parseLocaleParam(localeParam);

  if (!locale) {
    return {
      title: "JamesXP",
    };
  }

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
