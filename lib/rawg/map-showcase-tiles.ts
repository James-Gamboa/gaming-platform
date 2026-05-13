import type { RawgGameResult } from "@/types/rawg";
import type { HomeProjectTile } from "@/types/home-project-tile";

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

export const mapRawgResultsToShowcaseTiles = (
  results: RawgGameResult[],
  cardPrefix: string,
): HomeProjectTile[] => {
  return results
    .map((game) => {
      const cover = pickCover(game);
      if (!cover) {
        return null;
      }
      return {
        id: String(game.id),
        imageSrc: cover,
        imageAlt: `${cardPrefix}: ${game.name}`,
      };
    })
    .filter((tile): tile is HomeProjectTile => tile !== null);
};
