import { NEW_RELEASES_GAMES_PER_PAGE } from "@/constants/new-releases-layout";
import type { NewReleaseGameCard } from "@/types/new-release-game";

/** Splits catalog cards into carousel pages; each page gets its own featured tile. */
export const chunkNewReleaseCards = (
  games: NewReleaseGameCard[],
  perPage: number = NEW_RELEASES_GAMES_PER_PAGE,
): NewReleaseGameCard[][] => {
  if (games.length === 0) {
    return [];
  }

  const slides: NewReleaseGameCard[][] = [];

  for (let offset = 0; offset < games.length; offset += perPage) {
    slides.push(
      games.slice(offset, offset + perPage).map((game, index) => ({
        ...game,
        layout: index === 0 ? "featured" : "standard",
      })),
    );
  }

  return slides;
};
