import type { ReactNode } from "react";

import { locales } from "@/lang/locales";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export const generateStaticParams = () =>
  locales.map((locale) => ({ locale }));

const LocaleLayout = async ({
  children,
  params: _params,
}: LocaleLayoutProps) => {
  return <>{children}</>;
};

export default LocaleLayout;
