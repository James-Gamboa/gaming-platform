import type { Locale } from "@/lang/locales";

import type { ExploreDesk } from "@/lib/explore-desk";
import { DEFAULT_EXPLORE_DESK } from "@/lib/explore-desk";

export type HomeNavHash = "top" | "trending" | "new-releases" | "editorial";

export const buildHomeNavHref = (locale: Locale, section: HomeNavHash): string => {
  if (section === "top") {
    return `/${locale}`;
  }

  return `/${locale}#${section}`;
};

const hub = (locale: Locale, segment: string) => `/${locale}/${segment}`;

export const buildNewsPath = (locale: Locale) => hub(locale, "news");

export const buildSearchPath = (locale: Locale, query: string) =>
  `/${locale}/search?q=${encodeURIComponent(query)}`;

export const buildExplorePath = (
  locale: Locale,
  desk: ExploreDesk = DEFAULT_EXPLORE_DESK,
) => `/${locale}/explore?desk=${encodeURIComponent(desk)}`;
