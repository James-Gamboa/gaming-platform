import type { Locale } from "@/lang/locales";

export type HomeNavActiveArgs = {
  href: string;
  locale: Locale;
  pathname: string | null;
  hash: string;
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

/**
 * Active state for primary nav: locale hub routes, news hub, and in-page hashes on the home screen.
 */
export const isHomeNavLinkActive = ({
  href,
  locale,
  pathname,
  hash,
}: HomeNavActiveArgs): boolean => {
  const normalizedPath = normalizePathname(pathname, locale);
  const base = `/${locale}`;

  const hashIdx = href.indexOf("#");
  const pathPart = (hashIdx >= 0 ? href.slice(0, hashIdx) : href).split("?")[0];
  const pathOnly = pathPart.replace(/\/$/, "") || base;
  const hrefHash = hashIdx >= 0 ? href.slice(hashIdx) : null;

  if (hrefHash) {
    return normalizedPath === base && hash === hrefHash;
  }

  return normalizedPath === pathOnly;
};
