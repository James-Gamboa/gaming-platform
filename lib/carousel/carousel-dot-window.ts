/** Desktop: visible dot slots in the viewport. */
export const CAROUSEL_DOT_WINDOW_DESKTOP = 5;

/** Mobile: fewer slots for narrow screens. */
export const CAROUSEL_DOT_WINDOW_MOBILE = 3;

/** @deprecated Use responsive window sizes — kept for imports that expect a single cap. */
export const CAROUSEL_DOT_WINDOW_SIZE = CAROUSEL_DOT_WINDOW_DESKTOP;

/** Touch target + gap per dot slot (matches `size-11` control). */
export const CAROUSEL_DOT_SLOT_PX = 44;

export type CarouselDotViewport = {
  windowSize: number;
  slotPx: number;
  viewportPx: number;
};

export const getCarouselDotViewport = (
  windowSize: number,
  slotPx: number = CAROUSEL_DOT_SLOT_PX,
): CarouselDotViewport => ({
  windowSize,
  slotPx,
  viewportPx: windowSize * slotPx,
});

/**
 * Horizontal offset (px) for the dot track so `current` stays near the viewport center.
 */
export const getCarouselDotTrackOffset = (
  totalSlides: number,
  current: number,
  windowSize: number,
  slotPx: number = CAROUSEL_DOT_SLOT_PX,
): number => {
  if (totalSlides <= 0) {
    return 0;
  }
  if (totalSlides <= windowSize) {
    return 0;
  }

  const centerSlot = Math.floor(windowSize / 2);
  let startIndex = current - centerSlot;
  if (startIndex < 0) {
    startIndex = 0;
  }
  const maxStart = totalSlides - windowSize;
  if (startIndex > maxStart) {
    startIndex = maxStart;
  }

  return -startIndex * slotPx;
};

/**
 * Legacy helper — indices visible in the sliding window (for aria labels).
 */
export const getCarouselDotWindow = (
  totalSlides: number,
  current: number,
  windowSize: number = CAROUSEL_DOT_WINDOW_DESKTOP,
): number[] => {
  if (totalSlides <= 0) {
    return [];
  }
  if (totalSlides <= windowSize) {
    return Array.from({ length: totalSlides }, (_, index) => index);
  }

  const offset = -getCarouselDotTrackOffset(
    totalSlides,
    current,
    windowSize,
    CAROUSEL_DOT_SLOT_PX,
  );
  const startIndex = Math.round(offset / -CAROUSEL_DOT_SLOT_PX);

  return Array.from(
    { length: windowSize },
    (_, offsetIndex) => startIndex + offsetIndex,
  );
};
