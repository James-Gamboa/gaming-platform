import { buildGamePath } from "@/lib/game-paths";
import type { Locale } from "@/lang/locales";
import type { RawgGameResult } from "@/types/rawg";
import type { TrendingGameCard } from "@/types/trending-game";

const pickCover = (game: RawgGameResult): string | null => {
  if (game.background_image && game.background_image.length > 0) {
    return game.background_image;
  }
  const shot = game.short_screenshots?.[0]?.image;
  if (shot && shot.length > 0) {
    return shot;
  }
  return null;
};

const formatMetric = (game: RawgGameResult, locale: "en" | "es"): string => {
  const rating = game.rating > 0 ? game.rating.toFixed(1) : "—";
  const count = game.ratings_count;
  const fmt = new Intl.NumberFormat(locale === "es" ? "es" : "en", {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  const compact = fmt.format(count);
  return locale === "es"
    ? `${rating} ★ · ${compact} valoraciones`
    : `${rating} ★ · ${compact} ratings`;
};

export const mapRawgResultsToTrendingCards = (
  results: RawgGameResult[],
  locale: "en" | "es",
  fallbackCover: string,
  cardImagePrefix: string,
): TrendingGameCard[] => {
  return results.map((game) => {
    const cover = pickCover(game) ?? fallbackCover;
    const slug = game.slug || String(game.id);
    return {
      id: String(game.id),
      slug,
      title: game.name,
      coverSrc: cover,
      coverAlt: `${cardImagePrefix}: ${game.name}`,
      metricLabel: formatMetric(game, locale),
      href: buildGamePath(locale, slug),
    };
  });
};
