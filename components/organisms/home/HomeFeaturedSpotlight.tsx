import { GameCoverImage } from "@/components/atoms/game/GameCoverImage";
import { HOME_MEDIA } from "@/constants/home-media";
import { cn } from "@/lib/utils";

export type HomeFeaturedSpotlightProps = {
  imageAlt: string;
  /** Dynamic hero art (e.g. top catalog pick). Falls back to `fallbackSrc`. */
  imageSrc?: string;
  fallbackSrc?: string;
  className?: string;
};

/**
 * Wide cinematic banner — full-bleed width with Figma-aligned horizontal inset and overlays.
 */
export const HomeFeaturedSpotlight = ({
  imageAlt,
  imageSrc,
  fallbackSrc = HOME_MEDIA.hero.featuredSpotlight,
  className,
}: HomeFeaturedSpotlightProps) => {
  const src = imageSrc && imageSrc.length > 0 ? imageSrc : fallbackSrc;

  return (
    <section
      aria-label={imageAlt}
      className={cn("relative w-full py-10 sm:py-12 lg:py-14", className)}
    >
      <div className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 px-[clamp(1rem,10.25vw,9.1875rem)]">
        <div className="relative w-full overflow-hidden rounded-[20px] shadow-[var(--shadow-card)] ring-1 ring-inset ring-white/10">
          <div className="relative aspect-[1146/462] w-full max-w-none">
            <GameCoverImage
              src={src}
              alt={imageAlt}
              fill
              sizes="100vw"
              className="object-center"
              priority
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/60"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/85 to-transparent"
              aria-hidden
            />
          </div>
        </div>
      </div>
    </section>
  );
};
