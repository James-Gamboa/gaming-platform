import { HomeHeroInteractive } from "@/components/organisms/home/HomeHeroInteractive";
import {
  fetchTrendingCandidates,
  rankCatalogGames,
} from "@/lib/rawg/ranked-catalog";
import { pickGameCoverArt } from "@/lib/rawg/rawg-image-url";

const HERO_TILE_COUNT = 6;
const HERO_MIN_SCORE = 0.1;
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

export const HomeHero = async ({ locale, copy, className }: HomeHeroProps) => {
  const candidates = await fetchTrendingCandidates(24);
  const ranked = await rankCatalogGames(candidates, {
    minScore: HERO_MIN_SCORE,
    minResults: HERO_TILE_COUNT,
  });
  const tiles = ranked
    .map((game) => {
      const src = pickGameCoverArt(game, "card");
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
    .slice(0, HERO_TILE_COUNT);

  return (
    <HomeHeroInteractive
      locale={locale}
      copy={copy}
      tiles={tiles}
      className={className}
    />
  );
};
