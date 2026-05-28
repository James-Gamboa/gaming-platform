"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useMotionSettings } from "@/components/motion/motion-context";
import {
  CAROUSEL_DOT_SLOT_PX,
  CAROUSEL_DOT_WINDOW_DESKTOP,
  CAROUSEL_DOT_WINDOW_MOBILE,
  getCarouselDotTrackOffset,
  getCarouselDotViewport,
} from "@/lib/carousel/carousel-dot-window";
import { cn } from "@/lib/utils";

export type CarouselPageControlsLabels = {
  prev: string;
  next: string;
  dotsGroup: string;
  goToSlide: string;
  numeric: string;
};

export type CarouselPageControlsProps = {
  totalSlides: number;
  current: number;
  onPrev: () => void;
  onNext: () => void;
  onDotActivate: (index: number) => void;
  labels: CarouselPageControlsLabels;
  orientation?: "horizontal" | "vertical";
  /** When false, omits the numeric page line (e.g. parent sidebar shows it). */
  showNumeric?: boolean;
  className?: string;
};

const formatNumericLabel = (
  template: string,
  pageCurrent: number,
  pageTotal: number,
): string =>
  template
    .replace("{current}", String(pageCurrent))
    .replace("{total}", String(pageTotal));

const MOBILE_DOT_MEDIA = "(max-width: 639px)";

type CarouselDotStripProps = {
  totalSlides: number;
  current: number;
  windowSize: number;
  isVertical: boolean;
  dotsGroupLabel: string;
  goToSlideLabel: string;
  onDotActivate: (index: number) => void;
};

const CarouselDotStrip = ({
  totalSlides,
  current,
  windowSize,
  isVertical,
  dotsGroupLabel,
  goToSlideLabel,
  onDotActivate,
}: CarouselDotStripProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const { motionEnabled } = useMotionSettings();
  const { viewportPx, slotPx } = getCarouselDotViewport(windowSize);
  const trackOffset = getCarouselDotTrackOffset(
    totalSlides,
    current,
    windowSize,
    slotPx,
  );
  const usesSlidingViewport = totalSlides > windowSize;
  const trackSize = totalSlides * slotPx;

  useGSAP(
    () => {
      if (!trackRef.current || isVertical) {
        return;
      }

      const targetX = trackOffset;
      const targetY = 0;

      if (!motionEnabled) {
        gsap.set(trackRef.current, { x: targetX, y: targetY });
        return;
      }

      gsap.to(trackRef.current, {
        x: targetX,
        y: targetY,
        duration: 0.48,
        ease: "power2.out",
        overwrite: "auto",
      });
    },
    {
      dependencies: [
        current,
        totalSlides,
        windowSize,
        trackOffset,
        motionEnabled,
        isVertical,
      ],
      scope: trackRef,
    },
  );

  if (isVertical) {
    return (
      <div
        role="group"
        aria-label={dotsGroupLabel}
        className="flex flex-col items-center gap-3"
      >
        {Array.from({ length: totalSlides }, (_, dotIndex) => {
          const isActive = dotIndex === current;
          return (
            <CarouselDotButton
              key={dotIndex}
              dotIndex={dotIndex}
              isActive={isActive}
              goToSlideLabel={goToSlideLabel}
              onDotActivate={onDotActivate}
            />
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={`${dotsGroupLabel}. ${current + 1} / ${totalSlides}`}
      className={cn(
        "relative overflow-hidden",
        usesSlidingViewport &&
          "[mask-image:linear-gradient(90deg,transparent,black_14%,black_86%,transparent)]",
      )}
      style={{
        width: usesSlidingViewport ? viewportPx : trackSize,
        maxWidth: "100%",
      }}
    >
      <div
        ref={trackRef}
        className="flex will-change-transform"
        style={{
          width: trackSize,
          transform: usesSlidingViewport
            ? `translate3d(${trackOffset}px, 0, 0)`
            : undefined,
        }}
      >
        {Array.from({ length: totalSlides }, (_, dotIndex) => {
          const isActive = dotIndex === current;
          const distance = Math.abs(dotIndex - current);
          const isNearActive = distance <= 1;

          return (
            <CarouselDotButton
              key={dotIndex}
              dotIndex={dotIndex}
              isActive={isActive}
              isNearActive={isNearActive}
              goToSlideLabel={goToSlideLabel}
              onDotActivate={onDotActivate}
              slotPx={slotPx}
            />
          );
        })}
      </div>
    </div>
  );
};

type CarouselDotButtonProps = {
  dotIndex: number;
  isActive: boolean;
  isNearActive?: boolean;
  goToSlideLabel: string;
  onDotActivate: (index: number) => void;
  slotPx?: number;
};

const CarouselDotButton = ({
  dotIndex,
  isActive,
  isNearActive = false,
  goToSlideLabel,
  onDotActivate,
  slotPx = CAROUSEL_DOT_SLOT_PX,
}: CarouselDotButtonProps) => {
  const dotLabel = goToSlideLabel.replace("{n}", String(dotIndex + 1));

  return (
    <button
      type="button"
      aria-label={dotLabel}
      aria-current={isActive ? true : undefined}
      tabIndex={isActive ? 0 : -1}
      className="flex shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-full transition-[transform,opacity] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
      style={{ width: slotPx, height: slotPx }}
      onClick={() => onDotActivate(dotIndex)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onDotActivate(dotIndex);
        }
      }}
    >
      <span
        aria-hidden
        className={cn(
          "block shrink-0 rounded-full transition-all duration-300 ease-out",
          isActive
            ? "size-4 bg-[var(--color-brand-primary)] shadow-[0_0_14px_var(--color-brand-primary)] scale-110"
            : isNearActive
              ? "size-3 bg-[var(--color-text-muted)]/55"
              : "size-2.5 bg-[var(--color-border)]/80",
        )}
      />
    </button>
  );
};

export const CarouselPageControls = ({
  totalSlides,
  current,
  onPrev,
  onNext,
  onDotActivate,
  labels,
  orientation = "horizontal",
  showNumeric = true,
  className,
}: CarouselPageControlsProps) => {
  const [windowSize, setWindowSize] = useState(CAROUSEL_DOT_WINDOW_DESKTOP);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_DOT_MEDIA);
    const syncWindowSize = () => {
      setWindowSize(
        mq.matches ? CAROUSEL_DOT_WINDOW_MOBILE : CAROUSEL_DOT_WINDOW_DESKTOP,
      );
    };
    syncWindowSize();
    mq.addEventListener("change", syncWindowSize);
    return () => {
      mq.removeEventListener("change", syncWindowSize);
    };
  }, []);

  if (totalSlides <= 1) {
    return null;
  }

  const isVertical = orientation === "vertical";
  const PrevIcon = isVertical ? ChevronUpIcon : ChevronLeftIcon;
  const NextIcon = isVertical ? ChevronDownIcon : ChevronRightIcon;

  const handleDotsKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft" || (isVertical && event.key === "ArrowUp")) {
      event.preventDefault();
      onPrev();
    }
    if (
      event.key === "ArrowRight" ||
      (isVertical && event.key === "ArrowDown")
    ) {
      event.preventDefault();
      onNext();
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-4",
        isVertical ? "lg:gap-5" : "",
        className,
      )}
      onKeyDown={handleDotsKeyDown}
    >
      <div
        className={cn(
          "flex items-center justify-center",
          isVertical ? "flex-col gap-3" : "w-full max-w-lg gap-2 sm:gap-3",
        )}
      >
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          className="shrink-0 touch-manipulation rounded-full border-[var(--color-border)]/60"
          disabled={current <= 0}
          aria-label={labels.prev}
          onClick={onPrev}
        >
          <PrevIcon className="size-6" aria-hidden />
        </Button>

        <CarouselDotStrip
          totalSlides={totalSlides}
          current={current}
          windowSize={windowSize}
          isVertical={isVertical}
          dotsGroupLabel={labels.dotsGroup}
          goToSlideLabel={labels.goToSlide}
          onDotActivate={onDotActivate}
        />

        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          className="shrink-0 touch-manipulation rounded-full border-[var(--color-border)]/60"
          disabled={current >= totalSlides - 1}
          aria-label={labels.next}
          onClick={onNext}
        >
          <NextIcon className="size-6" aria-hidden />
        </Button>
      </div>

      {showNumeric ? (
        <p className="font-[family-name:var(--font-family-sans)] text-base tabular-nums text-[var(--color-text-muted)]">
          {formatNumericLabel(labels.numeric, current + 1, totalSlides)}
        </p>
      ) : null}
    </div>
  );
};
