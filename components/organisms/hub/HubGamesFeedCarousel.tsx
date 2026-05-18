"use client";

import { type RefObject, useCallback, useEffect, useState } from "react";

import {
  HubGameCard,
  type HubGameCardLabels,
} from "@/components/molecules/hub/HubGameCard";
import {
  CarouselPageControls,
  type CarouselPageControlsLabels,
} from "@/components/molecules/carousel/CarouselPageControls";
import { useLenisOptional } from "@/components/motion/smooth-scroll-provider";
import { TiltHoverFrame } from "@/components/motion/tilt-hover-frame";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import type { Locale } from "@/lang/locales";
import type { RawgGameResult } from "@/types/rawg";

export type HubGamesCarouselLabels = CarouselPageControlsLabels & {
  gameListAria: string;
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
                aria-label={`${labels.gameListAria}. ${formatNumericLabel(labels.numeric, slideIndex + 1, totalSlides)}`}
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
          <CarouselPageControls
            totalSlides={totalSlides}
            current={current}
            onPrev={handlePrev}
            onNext={handleNext}
            onDotActivate={handleDotActivate}
            labels={labels}
            className="mt-8"
          />
        ) : null}
      </Carousel>
    </div>
  );
};
