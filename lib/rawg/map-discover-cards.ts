import { buildGamePath } from "@/lib/game-paths";
import type { Locale } from "@/lang/locales";
import type { RawgGameResult } from "@/types/rawg";
import type { DiscoverGameCard } from "@/types/discover-game";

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

const formatSubtitle = (game: RawgGameResult, locale: "en" | "es"): string => {
  const genres = (game.genres ?? [])
    .slice(0, 2)
    .map((g) => g.name)
    .join(" · ");
  const released = game.released ?? "";
  if (locale === "es") {
    return [genres, released].filter(Boolean).join(" — ");
  }
  return [genres, released].filter(Boolean).join(" — ");
};

export const mapRawgResultsToDiscoverCards = (
  results: RawgGameResult[],
  locale: "en" | "es",
  fallbackCover: string,
  cardPrefix: string,
): DiscoverGameCard[] => {
  return results.map((game) => {
    const cover = pickCover(game) ?? fallbackCover;
    const slug = game.slug || String(game.id);
    return {
      id: String(game.id),
      title: game.name,
      subtitle: formatSubtitle(game, locale),
      coverSrc: cover,
      coverAlt: `${cardPrefix}: ${game.name}`,
      href: buildGamePath(locale, slug),
    };
  });
};
