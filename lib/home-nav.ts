import type { Locale } from "@/lang/locales";

export type HomeNavHash =
  | "top"
  | "about"
  | "trending"
  | "new-releases"
  | "showcase"
  | "contact";

export const buildHomeNavHref = (locale: Locale, hash: HomeNavHash): string => {
  if (hash === "top") {
    return `/${locale}`;
  }

  return `/${locale}#${hash}`;
};

const hub = (locale: Locale, segment: string) => `/${locale}/${segment}`;

export const buildNewsPath = (locale: Locale) => hub(locale, "news");
export const buildReviewsPath = (locale: Locale) => hub(locale, "reviews");
export const buildTrendingHubPath = (locale: Locale) => hub(locale, "trending");
export const buildUpcomingPath = (locale: Locale) => hub(locale, "upcoming");
export const buildEsportsPath = (locale: Locale) => hub(locale, "esports");
export const buildGuidesPath = (locale: Locale) => hub(locale, "guides");
export const buildTopGamesPath = (locale: Locale) => hub(locale, "top-games");
export const buildReleasesHubPath = (locale: Locale) => hub(locale, "releases");
export const buildCommunityPath = (locale: Locale) => hub(locale, "community");
