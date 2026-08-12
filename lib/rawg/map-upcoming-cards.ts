import { buildGamePath } from "@/lib/game-paths";
import { pickGameCoverArt } from "@/lib/rawg/rawg-image-url";
import type { Locale } from "@/lang/locales";
import type { RawgGameResult } from "@/types/rawg";
import type { UpcomingGameCard } from "@/types/upcoming-game";

const formatReleaseLabel = (
  iso: string | null,
  locale: Locale,
  tbaLabel: string,
): string => {
  if (!iso) {
    return tbaLabel;
  }
  try {
    return new Intl.DateTimeFormat(locale === "es" ? "es" : "en", {
      dateStyle: "medium",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
};

export const mapRawgResultsToUpcomingCards = (
  results: RawgGameResult[],
  locale: Locale,
  fallbackCover: string,
  cardImagePrefix: string,
  tbaLabel: string,
): UpcomingGameCard[] => {
  return results.map((game) => {
    const cover = pickGameCoverArt(game, "cardLarge") ?? fallbackCover;
    const slug = game.slug || String(game.id);
    return {
      id: String(game.id),
      slug,
      title: game.name,
      coverSrc: cover,
      coverAlt: `${cardImagePrefix}: ${game.name}`,
      href: buildGamePath(locale, slug),
      releaseLabel: formatReleaseLabel(game.released, locale, tbaLabel),
    };
  });
};
