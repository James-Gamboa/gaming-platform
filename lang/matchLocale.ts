import { defaultLocale, locales, type Locale } from "./locales";

/**
 * Picks a supported locale from the Accept-Language header (BCP 47 tags, ordered by quality).
 */
export const getLocaleFromAcceptLanguage = (
  acceptLanguage: string | null,
): Locale => {
  if (!acceptLanguage) {
    return defaultLocale;
  }

  const candidates = acceptLanguage.split(",").map((part) => {
    const [tag] = part.trim().split(";");
    return tag.trim().toLowerCase();
  });

  for (const tag of candidates) {
    if (locales.includes(tag as Locale)) {
      return tag as Locale;
    }

    const short = tag.split("-")[0];
    if (locales.includes(short as Locale)) {
      return short as Locale;
    }
  }

  return defaultLocale;
};
