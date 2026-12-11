import type { MetadataRoute } from "next";

import { locales } from "@/lang/locales";
import { getSiteUrl } from "@/lib/site-url";

const ROUTES = ["", "/explore?desk=trends", "/news", "/search"] as const;

const sitemap = (): MetadataRoute.Sitemap => {
  const origin = getSiteUrl().origin;
  const lastModified = new Date();
  return ROUTES.flatMap((route) =>
    locales.map((locale) => ({
      url: `${origin}/${locale}${route}`,
      lastModified,
      alternates: {
        languages: Object.fromEntries(
          locales.map((alt) => [alt, `${origin}/${alt}${route}`]),
        ),
      },
    })),
  );
};

export default sitemap;
