import type { RawgGameResult, RawgScreenshot } from "@/types/rawg";

/** Target widths for IGDB `/media/resize/{w}/{h}/` CDN paths. */
export type RawgImagePreset = "card" | "cardLarge" | "hero" | "backdrop";

const PRESET_WIDTH: Record<RawgImagePreset, number> = {
  card: 1280,
  cardLarge: 1600,
  hero: 1920,
  backdrop: 1920,
};

const RESIZE_PATH = /\/media\/resize\/(\d+)\/([^/]+)\//;

/**
 * Requests a larger variant from IGDB's resize CDN when the URL uses `/resize/{w}/`.
 * Non-resize URLs (e.g. full screenshots) are returned unchanged.
 */
export const upgradeRawgImageUrl = (
  url: string | null | undefined,
  preset: RawgImagePreset = "card",
): string | null => {
  if (!url?.trim()) {
    return null;
  }

  const trimmed = url.trim();
  const target = PRESET_WIDTH[preset];
  const match = RESIZE_PATH.exec(trimmed);

  if (!match) {
    return trimmed;
  }

  const currentWidth = Number.parseInt(match[1], 10);
  if (!Number.isFinite(currentWidth) || currentWidth >= target) {
    return trimmed;
  }

  return trimmed.replace(
    `/media/resize/${match[1]}/${match[2]}/`,
    `/media/resize/${target}/${match[2]}/`,
  );
};

const upgradeScreenshot = (
  shot: RawgScreenshot | undefined,
  preset: RawgImagePreset,
): string | null => upgradeRawgImageUrl(shot?.image, preset);

/**
 * Picks the sharpest available list artwork for cards and rails.
 * Prefers box art (`background_image`) at a higher resize width, then screenshots.
 */
export const pickGameCoverArt = (
  game: Pick<RawgGameResult, "background_image" | "short_screenshots">,
  preset: RawgImagePreset = "card",
): string | null => {
  const fromBackground = upgradeRawgImageUrl(game.background_image, preset);
  if (fromBackground) {
    return fromBackground;
  }

  for (const shot of game.short_screenshots ?? []) {
    const url = upgradeScreenshot(shot, preset);
    if (url) {
      return url;
    }
  }

  return null;
};

/** Gallery order: hero art first, then screenshots — all upgraded for card density. */
export const pickGameGalleryArt = (
  game: Pick<RawgGameResult, "background_image" | "short_screenshots">,
  preset: RawgImagePreset = "cardLarge",
): string[] => {
  const urls: string[] = [];
  const background = upgradeRawgImageUrl(game.background_image, preset);
  if (background) {
    urls.push(background);
  }

  for (const shot of game.short_screenshots ?? []) {
    const url = upgradeScreenshot(shot, preset);
    if (url) {
      urls.push(url);
    }
  }

  return [...new Set(urls)];
};
