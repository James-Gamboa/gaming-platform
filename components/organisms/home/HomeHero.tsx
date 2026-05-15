import { HomeHeroInteractive } from "@/components/organisms/home/HomeHeroInteractive";
import {
  catalogListingExclusions,
  trendingEligibleReleaseDates,
} from "@/lib/rawg/catalog-query-helpers";
import { fetchRawgGames } from "@/lib/rawg/rawg-fetch";
import type { Locale } from "@/lang/locales";

export type HomeHeroProps = {
  locale: Locale;
  copy: {
    kicker: string;
    title: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    a11y: {
      ctaPrimary: string;
      ctaSecondary: string;
      heroBackdrop: string;
      livePicks: string;
    };
  };
  className?: string;
};

const pickCover = (game: {
  background_image: string | null;
  short_screenshots?: { image: string }[];
}) => {
  if (game.background_image) {
    return game.background_image;
  }
  return game.short_screenshots?.[0]?.image ?? null;
};

export const HomeHero = async ({ locale, copy, className }: HomeHeroProps) => {
  const payload = await fetchRawgGames({
    pageSize: 12,
    ordering: "-added",
    dates: trendingEligibleReleaseDates(),
    ...catalogListingExclusions(),
  });
  const tiles = (payload?.results ?? [])
    .map((game) => {
      const src = pickCover(game);
      if (!src) {
        return null;
      }
      const slug = game.slug || String(game.id);
      return { id: game.id, title: game.name, src, slug };
    })
    .filter(
      (x): x is { id: number; title: string; src: string; slug: string } =>
        x !== null,
    )
    .slice(0, 6);

  return (
    <HomeHeroInteractive
      locale={locale}
      copy={copy}
      tiles={tiles}
      className={className}
    />
  );
};
