"use client";

import { useRef } from "react";

import {
  HubGamesFeedCarousel,
  type HubGamesFeedCarouselProps,
} from "@/components/organisms/hub/HubGamesFeedCarousel";

export type HubGamesDeskFeedSectionProps = Omit<
  HubGamesFeedCarouselProps,
  "scrollAnchorRef"
> & {
  feedTitle: string;
  feedSubtitle: string;
  dataAttribution: string;
};

/**
 * Anchors carousel paging scroll to the desk `<h2>` title, not the card grid.
 */
export const HubGamesDeskFeedSection = ({
  feedTitle,
  feedSubtitle,
  dataAttribution,
  ...carouselProps
}: HubGamesDeskFeedSectionProps) => {
  const feedTitleRef = useRef<HTMLHeadingElement>(null);

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-2 scroll-mt-[92px]">
        <h2
          ref={feedTitleRef}
          className="font-[family-name:var(--font-family-sans)] text-2xl font-bold text-[var(--color-text-primary)] sm:text-3xl"
        >
          {feedTitle}
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-text-primary)]/85 sm:text-base">
          {feedSubtitle}
        </p>
        <p className="text-xs text-[var(--color-text-muted)]">
          {dataAttribution}
        </p>
      </header>

      <HubGamesFeedCarousel {...carouselProps} scrollAnchorRef={feedTitleRef} />
    </div>
  );
};
