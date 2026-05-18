import { buildGamePath } from "@/lib/game-paths";
import type { Locale } from "@/lang/locales";
import type { NewReleasesFilterValue } from "@/lib/rawg/new-releases-filters";
import type { RawgGameResult } from "@/types/rawg";
import type {
  NewReleaseCardLayout,
  NewReleaseGameCard,
  NewReleaseStatusChip,
} from "@/types/new-release-game";

const layoutForIndex = (index: number): NewReleaseCardLayout =>
  index === 0 ? "featured" : "standard";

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

const formatReleased = (iso: string | null, locale: "en" | "es"): string => {
  if (!iso) {
    return locale === "es" ? "Sin fecha" : "TBA";
  }
  try {
    return new Intl.DateTimeFormat(locale === "es" ? "es" : "en", {
      dateStyle: "medium",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
};

const formatRatingCount = (count: number, locale: "en" | "es"): string => {
  const fmt = new Intl.NumberFormat(locale === "es" ? "es" : "en", {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  return fmt.format(count);
};

const daysUntilRelease = (iso: string | null): number | null => {
  if (!iso) {
    return null;
  }
  const release = new Date(iso);
  if (Number.isNaN(release.getTime())) {
    return null;
  }
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  release.setUTCHours(0, 0, 0, 0);
  return Math.round((release.getTime() - today.getTime()) / 86_400_000);
};

const resolveStatusChip = (
  game: RawgGameResult,
  filter: NewReleasesFilterValue,
): NewReleaseStatusChip => {
  const offset = daysUntilRelease(game.released);

  if (filter === "upcoming" || (offset !== null && offset > 0)) {
    return "comingSoon";
  }
  if (filter === "trending") {
    return "trending";
  }
  if (filter === "added" || filter === "popular") {
    return "mostPlayed";
  }
  if (offset === 0) {
    return "availableToday";
  }
  if (offset !== null && offset >= -7) {
    return "justReleased";
  }
  if (offset !== null && offset >= -14) {
    return "new";
  }
  return "new";
};

export const mapRawgResultsToNewReleaseCards = (
  results: RawgGameResult[],
  locale: "en" | "es",
  fallbackCover: string,
  cardPrefix: string,
  filter: NewReleasesFilterValue,
): NewReleaseGameCard[] => {
  return results.map((game, index) => {
    const cover = pickCover(game) ?? fallbackCover;
    const slug = game.slug || String(game.id);
    const genres = (game.genres ?? []).slice(0, 3).map((g) => g.name);
    const metacritic =
      typeof game.metacritic === "number" && game.metacritic > 0
        ? game.metacritic
        : null;

    return {
      id: String(game.id),
      title: game.name,
      href: buildGamePath(locale, slug),
      coverSrc: cover,
      coverAlt: `${cardPrefix}: ${game.name}`,
      genres,
      released: game.released,
      releasedLabel: formatReleased(game.released, locale),
      metacritic,
      rating: game.rating,
      ratingsCount: game.ratings_count,
      ratingsCountLabel: formatRatingCount(game.ratings_count, locale),
      statusChip: resolveStatusChip(game, filter),
      layout: layoutForIndex(index),
    };
  });
};
