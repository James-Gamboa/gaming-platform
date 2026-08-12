/**
 * IGDB CDN image helpers.
 * @see https://api-docs.igdb.com/#images
 */

export type IgdbImageSize =
  | "cover_small"
  | "cover_big"
  | "cover_big_2x"
  | "screenshot_med"
  | "screenshot_big"
  | "screenshot_huge"
  | "720p"
  | "1080p";

const IGDB_IMAGE_BASE = "https://images.igdb.com/igdb/image/upload";

export const buildIgdbImageUrl = (
  imageId: string | null | undefined,
  size: IgdbImageSize = "cover_big_2x",
): string | null => {
  if (!imageId?.trim()) {
    return null;
  }
  return `${IGDB_IMAGE_BASE}/t_${size}/${imageId.trim()}.jpg`;
};
