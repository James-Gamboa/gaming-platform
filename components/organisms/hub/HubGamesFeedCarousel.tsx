"use client";

import {
  type KeyboardEvent,
  type RefObject,
  useCallback,
  useEffect,
  useState,
} from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import {
  HubGameCard,
  type HubGameCardLabels,
} from "@/components/molecules/hub/HubGameCard";
import { useLenisOptional } from "@/components/motion/smooth-scroll-provider";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { TiltHoverFrame } from "@/components/motion/tilt-hover-frame";
import type { Locale } from "@/lang/locales";
import { cn } from "@/lib/utils";
import type { RawgGameResult } from "@/types/rawg";

export type HubGamesCarouselLabels = {
  gameListAria: string;
  carouselPrev: string;
  carouselNext: string;
  carouselDotsGroup: string;
  carouselGoToSlide: string;
  carouselNumeric: string;
};

export type HubGamesFeedCarouselProps = {
  locale: Locale;
  slides: RawgGameResult[][];
  cardLabels: HubGameCardLabels;
  labels: HubGamesCarouselLabels;
  /** Scroll target (e.g. section title) when changing carousel page — not the card grid. */
  scrollAnchorRef?: RefObject<HTMLElement | null>;
};

const formatNumericLabel = (
  template: string,
  current: number,
  total: number,
): string =>
  template
    .replace("{current}", String(current))
    .replace("{total}", String(total));

/** Space for sticky header; keep in sync with title `scroll-mt-*` in `HubGamesDeskFeedSection`. */
const CAROUSEL_SCROLL_OFFSET_PX = 92;

export const HubGamesFeedCarousel = ({
  locale,
  slides,
  cardLabels,
  labels,
  scrollAnchorRef,
}: HubGamesFeedCarouselProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const lenis = useLenisOptional();

  const totalSlides = slides.length;

  const handleSelect = useCallback((carousel: CarouselApi | undefined) => {
    if (!carousel) {
      return;
    }
    setCurrent(carousel.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!api) {
      return;
    }
    handleSelect(api);
    api.on("reInit", handleSelect);
    api.on("select", handleSelect);
    return () => {
      api.off("select", handleSelect);
      api.off("reInit", handleSelect);
    };
  }, [api, handleSelect]);

  const scrollCarouselIntoView = useCallback((): void => {
    window.requestAnimationFrame(() => {
      const anchor = scrollAnchorRef?.current ?? null;
      if (!anchor) {
        return;
      }

      if (lenis) {
        lenis.scrollTo(anchor, {
          offset: -CAROUSEL_SCROLL_OFFSET_PX,
          duration: 0.92,
          programmatic: true,
        });
        return;
      }

      anchor.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest",
      });
    });
  }, [lenis, scrollAnchorRef]);

  const handlePrev = () => {
    api?.scrollPrev();
    scrollCarouselIntoView();
  };

  const handleNext = () => {
    api?.scrollNext();
    scrollCarouselIntoView();
  };

  const handleDotActivate = (index: number) => {
    api?.scrollTo(index);
    scrollCarouselIntoView();
  };

  const handleDotsKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (totalSlides <= 1) {
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }
  };

  const showChrome = totalSlides > 1;

  return (
    <div className="space-y-6">
      <Carousel
        className="w-full touch-pan-y"
        opts={{ loop: false, align: "start", watchDrag: false }}
        setApi={setApi}
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {slides.map((slideGames, slideIndex) => (
            <CarouselItem key={slideIndex} className="basis-full pl-2 md:pl-4">
              <ul
                aria-label={`${labels.gameListAria}. ${formatNumericLabel(labels.carouselNumeric, slideIndex + 1, totalSlides)}`}
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              >
                {slideGames.map((game) => (
                  <li key={game.id} className="h-full">
                    <TiltHoverFrame maxTilt={5}>
                      <HubGameCard
                        game={game}
                        locale={locale}
                        labels={cardLabels}
                      />
                    </TiltHoverFrame>
                  </li>
                ))}
              </ul>
            </CarouselItem>
          ))}
        </CarouselContent>

        {showChrome ? (
          <div
            className="mt-8 flex flex-col items-center gap-4"
            onKeyDown={handleDotsKeyDown}
          >
            <div className="flex w-full max-w-md flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Button
                type="button"
                variant="outline"
                size="icon-lg"
                className="shrink-0 touch-manipulation rounded-full border-[var(--color-border)]/60"
                disabled={current <= 0}
                aria-label={labels.carouselPrev}
                onClick={handlePrev}
              >
                <ChevronLeftIcon className="size-6" aria-hidden />
              </Button>

              <div
                role="group"
                aria-label={labels.carouselDotsGroup}
                className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
              >
                {slides.map((_, dotIndex) => {
                  const isActive = dotIndex === current;
                  const dotLabel = labels.carouselGoToSlide.replace(
                    "{n}",
                    String(dotIndex + 1),
                  );
                  return (
                    <button
                      key={dotIndex}
                      type="button"
                      aria-label={dotLabel}
                      aria-current={isActive ? true : undefined}
                      tabIndex={0}
                      className="flex size-11 touch-manipulation items-center justify-center rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
                      onClick={() => handleDotActivate(dotIndex)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          handleDotActivate(dotIndex);
                        }
                      }}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "block size-4 shrink-0 rounded-full transition-colors",
                          isActive
                            ? "bg-[var(--color-brand-primary)]"
                            : "bg-[var(--color-border)] hover:bg-[var(--color-text-muted)]/50",
                        )}
                      />
                    </button>
                  );
                })}
              </div>

              <Button
                type="button"
                variant="outline"
                size="icon-lg"
                className="shrink-0 touch-manipulation rounded-full border-[var(--color-border)]/60"
                disabled={current >= totalSlides - 1}
                aria-label={labels.carouselNext}
                onClick={handleNext}
              >
                <ChevronRightIcon className="size-6" aria-hidden />
              </Button>
            </div>

            <p className="font-[family-name:var(--font-family-sans)] text-base tabular-nums text-[var(--color-text-muted)]">
              {formatNumericLabel(
                labels.carouselNumeric,
                current + 1,
                totalSlides,
              )}
            </p>
          </div>
        ) : null}
      </Carousel>
    </div>
  );
};
