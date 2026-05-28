"use client";

import { useCallback, useEffect, useState } from "react";

import { GameCoverImage } from "@/components/atoms/game/GameCoverImage";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

export type MiniImageCarouselProps = {
  images: string[];
  alt: string;
  className?: string;
  sizes?: string;
  /** e.g. aspect-video, aspect-[16/10] */
  aspectClassName?: string;
};

export const MiniImageCarousel = ({
  images,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 520px",
  aspectClassName = "aspect-[16/10]",
}: MiniImageCarouselProps) => {
  const clean = images.filter((u) => u && u.length > 0);
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const handleImgError = useCallback((src: string) => {
    setFailed((prev) => ({ ...prev, [src]: true }));
  }, []);

  useEffect(() => {
    setFailed({});
  }, [images]);

  const visible = clean.filter((src) => !failed[src]);

  if (visible.length === 0) {
    return (
      <div
        className={cn(
          "flex w-full items-center justify-center bg-[var(--color-overlay-dark-medium)] text-sm text-[var(--color-text-muted)]",
          aspectClassName,
          className,
        )}
        role="img"
        aria-label={alt}
      >
        —
      </div>
    );
  }

  if (visible.length === 1) {
    return (
      <div
        className={cn(
          "relative w-full overflow-hidden",
          aspectClassName,
          className,
        )}
      >
        <GameCoverImage
          src={visible[0]}
          alt={alt}
          fill
          sizes={sizes}
          onError={() => {
            handleImgError(visible[0]);
          }}
        />
      </div>
    );
  }

  return (
    <Carousel
      className={cn("w-full", className)}
      opts={{ loop: true, align: "start" }}
      aria-label={alt}
    >
      <CarouselContent className="-ml-0">
        {visible.map((src, index) => (
          <CarouselItem key={`${src}-${index}`} className="pl-0">
            <div
              className={cn("relative w-full overflow-hidden", aspectClassName)}
            >
              <GameCoverImage
                src={src}
                alt={`${alt} — ${index + 1} / ${visible.length}`}
                fill
                sizes={sizes}
                onError={() => {
                  handleImgError(src);
                }}
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious
        type="button"
        className="left-2 border-[var(--color-border)]/60 bg-[var(--color-surface-elevated)]/90 text-[var(--color-text-primary)]"
      />
      <CarouselNext
        type="button"
        className="right-2 border-[var(--color-border)]/60 bg-[var(--color-surface-elevated)]/90 text-[var(--color-text-primary)]"
      />
    </Carousel>
  );
};
