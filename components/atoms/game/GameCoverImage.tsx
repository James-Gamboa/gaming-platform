import Image, { type ImageProps } from "next/image";

import { cn } from "@/lib/utils";

/** Default Next/Image quality for game artwork (listed in `next.config.js`). */
export const GAME_COVER_IMAGE_QUALITY = 92;

export type GameCoverImageProps = Omit<ImageProps, "quality"> & {
  quality?: number;
};

/**
 * Optimized cover renderer: higher encoder quality and GPU-friendly hover scale.
 */
export const GameCoverImage = ({
  quality = GAME_COVER_IMAGE_QUALITY,
  className,
  ...props
}: GameCoverImageProps) => (
  <Image
    quality={quality}
    className={cn("object-cover will-change-transform", className)}
    {...props}
  />
);
