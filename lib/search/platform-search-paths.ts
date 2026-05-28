import { buildGamePath } from "@/lib/game-paths";
import { buildExplorePath } from "@/lib/home-nav";
import { buildSearchPagePath } from "@/lib/search/search-url";
import type { PlatformSearchResult } from "@/types/platform-search";
import type { Locale } from "@/lang/locales";

export const buildPlatformSearchResultHref = (
  locale: Locale,
  result: PlatformSearchResult,
): string => {
  if (result.type === "game") {
    return buildGamePath(locale, result.slug);
  }

  if (result.type === "genre") {
    return `/${locale}/explore?desk=trends&genre=${result.id}`;
  }

  const exploreBase = buildExplorePath(locale, "top-games");
  const q = encodeURIComponent(result.name);
  return `${exploreBase}&q=${q}`;
};

export const buildPlatformSearchPageHref = (
  locale: Locale,
  query: string,
): string => buildSearchPagePath(locale, query);

/** @deprecated Use buildPlatformSearchPageHref */
export const buildPlatformSearchExploreHref = buildPlatformSearchPageHref;
