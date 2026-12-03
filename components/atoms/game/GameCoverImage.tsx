import Image, { type ImageProps } from "next/image";

import { cn } from "@/lib/utils";

/** Default Next/Image quality for game artwork (listed in `next.config.js`). */
export const GAME_COVER_IMAGE_QUALITY = 92;

export type GameCoverImageProps = Omit<ImageProps, "quality"> & {
  quality?: number;
};

/**
 * Absolute CDN URLs (IGDB, Steam, …) already ship sized JPEGs.
 * On Vercel, `/_next/image` often 400/403s when the optimizer fetches those hosts,
 * which shows as a broken icon even though titles load. Serve them directly.
 */
const isHttpUrl = (value: string): boolean => {
  const head = value.slice(0, 8).toLowerCase();
  return head.startsWith("http://") || head.startsWith("https://");
};

const shouldBypassOptimizer = (
  src: ImageProps["src"],
  unoptimized: boolean | undefined,
): boolean => {
  if (unoptimized != null) {
    return unoptimized;
  }
  return typeof src === "string" && /^https?:\/\//i.test(src);
};

/**
 * Cover renderer: GPU-friendly hover scale; bypasses Vercel image proxy for remote CDNs.
 */
export const GameCoverImage = ({
  quality = GAME_COVER_IMAGE_QUALITY,
  className,
  unoptimized,
  src,
  ...props
}: GameCoverImageProps) => (
  <Image
    src={src}
    quality={quality}
    unoptimized={shouldBypassOptimizer(src, unoptimized)}
    className={cn("object-cover will-change-transform", className)}
    {...props}
  />
);
