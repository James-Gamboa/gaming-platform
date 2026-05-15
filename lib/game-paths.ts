import type { Locale } from "@/lang/locales";

/** Internal game detail URL: /{locale}/game/{slug} */
export const buildGamePath = (locale: Locale, slug: string): string =>
  `/${locale}/game/${encodeURIComponent(slug)}`;
