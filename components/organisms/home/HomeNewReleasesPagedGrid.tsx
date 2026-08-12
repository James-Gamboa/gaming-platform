"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import {
  CarouselPageControls,
  type CarouselPageControlsLabels,
} from "@/components/molecules/carousel/CarouselPageControls";
import {
  HomeNewReleasesFilterBar,
  type HomeNewReleasesFilterBarCopy,
  type HomeNewReleasesGenreOption,
} from "@/components/molecules/home/HomeNewReleasesFilterBar";
import {
  HomeNewReleaseCard,
  type HomeNewReleaseCardCopy,
} from "@/components/molecules/home/HomeNewReleaseCard";
import {
  HomeNewReleasesActiveSpotlight,
  type HomeNewReleasesActiveSpotlightCopy,
} from "@/components/molecules/home/HomeNewReleasesActiveSpotlight";
import { useLenisOptional } from "@/components/motion/smooth-scroll-provider";
import { useMotionSettings } from "@/components/motion/motion-context";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { NEW_RELEASES_GAMES_PER_PAGE } from "@/constants/new-releases-layout";
import { ensureGsapPlugins } from "@/lib/motion/register-gsap";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lang/locales";
import type { NewReleasesFilterValue } from "@/lib/rawg/new-releases-filters";
import type {
  NewReleaseCardLayout,
  NewReleaseGameCard,
} from "@/types/new-release-game";

export type HomeNewReleasesCarouselLabels = CarouselPageControlsLabels & {
  listAria: string;
  showingCount: string;
};

export type HomeNewReleasesPagedGridProps = {
  locale: Locale;
  genres: HomeNewReleasesGenreOption[];
  filterCopy: HomeNewReleasesFilterBarCopy;
  currentFilter: NewReleasesFilterValue;
  currentGenreId?: number;
  slides: NewReleaseGameCard[][];
  cardCopy: HomeNewReleaseCardCopy;
  spotlightCopy: HomeNewReleasesActiveSpotlightCopy;
  carouselLabels: HomeNewReleasesCarouselLabels;
  totalGameCount: number;
  className?: string;
};

/** Offset for sticky header when scrolling the catalog into view on page change. */
const CAROUSEL_SCROLL_OFFSET_PX = 92;

const formatShowingCount = (
  template: string,
  start: number,
  end: number,
  total: number,
): string =>
  template
    .replace("{start}", String(start))
    .replace("{end}", String(end))
    .replace("{total}", String(total));

const formatNumericLabel = (
  template: string,
  current: number,
  total: number,
): string =>
  template
    .replace("{current}", String(current))
    .replace("{total}", String(total));

const bentoClassForLayout = (layout: NewReleaseCardLayout): string => {
  if (layout === "featured") {
    return "lg:col-span-2 lg:row-span-2";
  }
  return "lg:col-span-1";
};

const revealSlideCards = (slideRoot: HTMLElement | null): void => {
  if (!slideRoot) {
    return;
  }
  const cards = slideRoot.querySelectorAll("[data-nr-card]");
  if (cards.length === 0) {
    return;
  }
  gsap.fromTo(
    cards,
    { autoAlpha: 0, y: 24, filter: "blur(6px)" },
    {
      autoAlpha: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 0.55,
      stagger: 0.06,
      ease: "power2.out",
      overwrite: "auto",
    },
  );
};

export const HomeNewReleasesPagedGrid = ({
  locale,
  genres,
  filterCopy,
  currentFilter,
  currentGenreId,
  slides,
  cardCopy,
  spotlightCopy,
  carouselLabels,
  totalGameCount,
  className,
}: HomeNewReleasesPagedGridProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const catalogAnchorRef = useRef<HTMLDivElement>(null);
  const activeSlideRef = useRef<HTMLUListElement>(null);
  const prevCurrentRef = useRef(0);
  const lenis = useLenisOptional();
  const { motionEnabled } = useMotionSettings();

  const totalSlides = slides.length;
  const showChrome = totalSlides > 1;
  const showCountHint = totalGameCount > NEW_RELEASES_GAMES_PER_PAGE;
  const rangeStart = current * NEW_RELEASES_GAMES_PER_PAGE + 1;
  const rangeEnd = Math.min(
    (current + 1) * NEW_RELEASES_GAMES_PER_PAGE,
    totalGameCount,
  );

  const controlLabels: CarouselPageControlsLabels = {
    prev: carouselLabels.prev,
    next: carouselLabels.next,
    dotsGroup: carouselLabels.dotsGroup,
    goToSlide: carouselLabels.goToSlide,
    numeric: carouselLabels.numeric,
  };

  const handleSelect = useCallback((carousel: CarouselApi | undefined) => {
    if (!carousel) {
      return;
    }
    const next = carousel.selectedScrollSnap();
    setSlideDirection(next >= prevCurrentRef.current ? 1 : -1);
    prevCurrentRef.current = next;
    setCurrent(next);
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

  useEffect(() => {
    api?.scrollTo(0, true);
    prevCurrentRef.current = 0;
    setSlideDirection(1);
    setCurrent(0);
  }, [api, slides]);

  useGSAP(
    () => {
      if (!motionEnabled) {
        return;
      }
      ensureGsapPlugins();
      revealSlideCards(activeSlideRef.current);
    },
    { dependencies: [motionEnabled, current, slides], scope: activeSlideRef },
  );

  const scrollCatalogIntoView = useCallback((): void => {
    window.requestAnimationFrame(() => {
      const anchor = catalogAnchorRef.current;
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
  }, [lenis]);

  const handlePrev = () => {
    api?.scrollPrev();
    scrollCatalogIntoView();
  };

  const handleNext = () => {
    api?.scrollNext();
    scrollCatalogIntoView();
  };

  const handleDotActivate = (index: number) => {
    api?.scrollTo(index);
    scrollCatalogIntoView();
  };

  if (slides.length === 0) {
    return (
      <div className={cn("space-y-5", className)}>
        <Suspense fallback={null}>
          <HomeNewReleasesFilterBar
            locale={locale}
            genres={genres}
            copy={filterCopy}
            currentFilter={currentFilter}
            currentGenreId={currentGenreId}
            layout="bar"
            className="lg:hidden"
          />
        </Suspense>
        <div className="lg:flex lg:items-start lg:gap-6 xl:gap-8">
          <aside
            aria-label={filterCopy.filterLabel}
            className="hidden shrink-0 lg:block lg:w-[min(100%,15.5rem)] xl:w-60"
          >
            <div className="sticky top-28">
              <Suspense fallback={null}>
                <HomeNewReleasesFilterBar
                  locale={locale}
                  genres={genres}
                  copy={filterCopy}
                  currentFilter={currentFilter}
                  currentGenreId={currentGenreId}
                  layout="rail"
                />
              </Suspense>
            </div>
          </aside>
          <div className="min-w-0 flex-1 rounded-[1.25rem] border border-dashed border-[var(--color-border)]/40 px-6 py-14 text-center">
            <p className="text-sm font-medium text-[var(--color-text-primary)]">
              {locale === "es"
                ? "No hay juegos para este filtro todavía."
                : "No games for this filter yet."}
            </p>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              {locale === "es"
                ? "Prueba otra vista del menú o vuelve en unos minutos."
                : "Try another view in the menu, or check back in a few minutes."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("space-y-5", className)}>
      <Suspense fallback={null}>
        <HomeNewReleasesFilterBar
          locale={locale}
          genres={genres}
          copy={filterCopy}
          currentFilter={currentFilter}
          currentGenreId={currentGenreId}
          layout="bar"
          className="lg:hidden"
        />
      </Suspense>

      <div className="lg:flex lg:items-start lg:gap-6 xl:gap-8">
        <aside
          aria-label={filterCopy.filterLabel}
          className="hidden shrink-0 lg:block lg:w-[min(100%,15.5rem)] xl:w-60"
        >
          <div className="sticky top-28">
            <Suspense fallback={null}>
              <HomeNewReleasesFilterBar
                locale={locale}
                genres={genres}
                copy={filterCopy}
                currentFilter={currentFilter}
                currentGenreId={currentGenreId}
                layout="rail"
              />
            </Suspense>
          </div>
        </aside>

        <div
          ref={catalogAnchorRef}
          className="min-w-0 flex-1 scroll-mt-[92px] space-y-5"
        >
          {showCountHint ? (
            <p className="text-sm font-medium tabular-nums text-[var(--color-text-muted)]">
              {formatShowingCount(
                carouselLabels.showingCount,
                rangeStart,
                rangeEnd,
                totalGameCount,
              )}
            </p>
          ) : null}

          <Carousel
            className="w-full touch-pan-y"
            opts={{ loop: false, align: "start", watchDrag: true }}
            setApi={setApi}
          >
            <CarouselContent className="-ml-0">
              {slides.map((pageGames, slideIndex) => {
                const isActiveSlide = slideIndex === current;
                return (
                  <CarouselItem key={slideIndex} className="basis-full pl-0">
                    <ul
                      ref={isActiveSlide ? activeSlideRef : undefined}
                      aria-label={`${carouselLabels.listAria}. ${formatNumericLabel(carouselLabels.numeric, slideIndex + 1, totalSlides)}`}
                      className="flex gap-3 overflow-x-auto overscroll-x-contain pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory sm:gap-4 lg:grid lg:grid-flow-dense lg:grid-cols-4 lg:auto-rows-[minmax(14rem,auto)] lg:gap-4 lg:overflow-visible lg:pb-0"
                    >
                      {pageGames.map((game) => (
                        <li
                          key={`${slideIndex}-${game.id}`}
                          data-nr-card
                          className={cn(
                            "h-full shrink-0 snap-center lg:shrink",
                            bentoClassForLayout(game.layout),
                          )}
                        >
                          {game.layout === "featured" ? (
                            <>
                              <div className="hidden h-full lg:block">
                                <HomeNewReleasesActiveSpotlight
                                  game={game}
                                  locale={locale}
                                  copy={spotlightCopy}
                                  slideIndex={slideIndex}
                                  slideDirection={slideDirection}
                                  shouldAnimate={isActiveSlide}
                                  variant="embedded"
                                  className="h-full"
                                />
                              </div>
                              <div className="h-full lg:hidden">
                                <HomeNewReleaseCard
                                  game={game}
                                  copy={cardCopy}
                                  locale={locale}
                                  className="h-full w-[min(82vw,18.5rem)] sm:w-[min(78vw,20rem)]"
                                />
                              </div>
                            </>
                          ) : (
                            <HomeNewReleaseCard
                              game={game}
                              copy={cardCopy}
                              locale={locale}
                              className="h-full lg:w-full"
                            />
                          )}
                        </li>
                      ))}
                    </ul>
                  </CarouselItem>
                );
              })}
            </CarouselContent>

            {showChrome ? (
              <CarouselPageControls
                totalSlides={totalSlides}
                current={current}
                onPrev={handlePrev}
                onNext={handleNext}
                onDotActivate={handleDotActivate}
                labels={controlLabels}
                className="mt-8"
              />
            ) : null}
          </Carousel>
        </div>
      </div>
    </div>
  );
};
