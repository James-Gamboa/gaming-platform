import type { NewReleaseGameCard } from "@/types/new-release-game";

/** Spotlight game for the active carousel page (featured tile or first card). */
export const getSlideSpotlightGame = (
  slide: NewReleaseGameCard[] | undefined,
): NewReleaseGameCard | null => {
  if (!slide?.length) {
    return null;
  }
  return slide.find((game) => game.layout === "featured") ?? slide[0] ?? null;
};
