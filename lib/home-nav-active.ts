import type { Locale } from "@/lang/locales";

import { parseExploreDesk } from "@/lib/explore-desk";

export type HomeNavActiveArgs = {
  href: string;
  locale: Locale;
  pathname: string | null;
  hash: string;
  /** `desk` search param when viewing `/[locale]/explore`. */
  exploreDesk?: string | null;
};

const normalizePathname = (pathname: string | null, locale: Locale): string => {
  if (!pathname) {
    return `/${locale}`;
  }
  const trimmed = pathname.replace(/\/$/, "") || `/${locale}`;
  if (trimmed === `/${locale}/`) {
    return `/${locale}`;
  }
  return trimmed;
};

const parseHrefPathAndQuery = (href: string) => {
  const [beforeHash, h = ""] = href.split("#");
  const hash = h ? `#${h}` : "";
  const [pathPart, q = ""] = beforeHash.split("?");
  const pathOnly = pathPart.replace(/\/$/, "") || pathPart;
  const searchParams = new URLSearchParams(q);
  return { pathOnly, hash, searchParams };
};

/**
 * Active state for primary nav: locale routes, news, explore desks, and in-page hashes on home.
 */
export const isHomeNavLinkActive = ({
  href,
  locale,
  pathname,
  hash,
  exploreDesk,
}: HomeNavActiveArgs): boolean => {
  const normalizedPath = normalizePathname(pathname, locale);
  const base = `/${locale}`;
  const {
    pathOnly: hrefPath,
    hash: hrefHash,
    searchParams: hrefSearch,
  } = parseHrefPathAndQuery(href);

  if (hrefHash) {
    return normalizedPath === base && hash === hrefHash;
  }

  if (hrefPath.includes("/explore")) {
    if (!normalizedPath.endsWith("/explore")) {
      return false;
    }
    const hrefDesk = parseExploreDesk(hrefSearch.get("desk") ?? undefined);
    const currentDesk = parseExploreDesk(exploreDesk ?? undefined);
    return hrefDesk === currentDesk;
  }

  return normalizedPath === hrefPath;
};
