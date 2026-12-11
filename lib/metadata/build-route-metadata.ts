import type { Metadata } from "next";

import { getSiteUrl } from "@/lib/site-url";
import type { Locale } from "@/lang/locales";

export type RouteMetadataInput = {
  locale: Locale;
  /** Path and optional query, e.g. `/en/news` or `/es/explore?desk=esports`. */
  path: string;
  title: string;
  description: string;
  /** Optional OG/Twitter image path relative to site root, e.g. `/icon.svg` */
  ogImagePath?: string;
};

const ogLocale = (locale: Locale): string =>
  locale === "es" ? "es_ES" : "en_US";

/**
 * Builds Next.js `Metadata` with template-friendly title, alternates, OG, Twitter, icons.
 */
export const buildRouteMetadata = ({
  locale,
  path,
  title,
  description,
  ogImagePath = "/icon.svg",
}: RouteMetadataInput): Metadata => {
  const base = getSiteUrl();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const canonical = new URL(normalized, base).toString();
  const enPath = normalized.replace(/^\/(en|es)(?=\/|$)/, "/en");
  const esPath = normalized.replace(/^\/(en|es)(?=\/|$)/, "/es");
  const enUrl = new URL(enPath, base).toString();
  const esUrl = new URL(esPath, base).toString();
  const ogImage = new URL(ogImagePath, base).toString();

  return {
    title,
    description,
    metadataBase: base,
    alternates: {
      canonical,
      languages: {
        en: enUrl,
        es: esUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Jamesplay",
      locale: ogLocale(locale),
      type: "website",
      images: [{ url: ogImage, alt: "Jamesplay" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
};
