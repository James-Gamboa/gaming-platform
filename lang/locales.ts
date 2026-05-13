export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Forwarded by proxy so the root layout can set <html lang>. */
export const LOCALE_REQUEST_HEADER = "x-next-locale" as const;

/**
 * Normalizes dynamic `[locale]` segments (trim, lowercase) and validates
 * against supported locales.
 */
export const parseLocaleParam = (raw: string): Locale | undefined => {
  const normalized = raw.trim().toLowerCase();
  if (!locales.includes(normalized as Locale)) {
    return undefined;
  }
  return normalized as Locale;
};
