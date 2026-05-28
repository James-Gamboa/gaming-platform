import {
  formatTrendingCardMetric,
  type GameCardMetricsCopy,
} from "@/lib/game-card-metadata";
import { buildGamePath } from "@/lib/game-paths";
import { pickGameCoverArt } from "@/lib/rawg/rawg-image-url";
import type { Locale } from "@/lang/locales";
import type { RawgGameResult } from "@/types/rawg";
import type { TrendingGameCard } from "@/types/trending-game";

export const mapRawgResultsToTrendingCards = (
  results: RawgGameResult[],
  locale: "en" | "es",
  fallbackCover: string,
  cardImagePrefix: string,
  metricsCopy: GameCardMetricsCopy,
): TrendingGameCard[] => {
  return results.map((game) => {
    const cover = pickGameCoverArt(game, "cardLarge") ?? fallbackCover;
    const slug = game.slug || String(game.id);
    return {
      id: String(game.id),
      slug,
      title: game.name,
      coverSrc: cover,
      coverAlt: `${cardImagePrefix}: ${game.name}`,
      metricLabel: formatTrendingCardMetric(game, locale, metricsCopy),
      href: buildGamePath(locale, slug),
    };
  });
};
