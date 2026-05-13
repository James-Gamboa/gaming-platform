import type { Locale } from "@/lang/locales";

import type { ExploreDesk } from "@/lib/explore-desk";
import { DEFAULT_EXPLORE_DESK } from "@/lib/explore-desk";

export type HomeNavHash =
  | "top"
  | "trending"
  | "new-releases"
  | "showcase"
  | "editorial"
  | "contact";

export const buildHomeNavHref = (locale: Locale, hash: HomeNavHash): string => {
  if (hash === "top") {
    return `/${locale}`;
  }

  return `/${locale}#${hash}`;
};

const hub = (locale: Locale, segment: string) => `/${locale}/${segment}`;

export const buildNewsPath = (locale: Locale) => hub(locale, "news");

export const buildExplorePath = (locale: Locale, desk: ExploreDesk = DEFAULT_EXPLORE_DESK) =>
  `/${locale}/explore?desk=${encodeURIComponent(desk)}`;
