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
};

/**
 * Anchors carousel paging scroll to the desk `<h2>` title, not the card grid.
 */
export const HubGamesDeskFeedSection = ({
  feedTitle,
  ...carouselProps
}: HubGamesDeskFeedSectionProps) => {
  const feedTitleRef = useRef<HTMLHeadingElement>(null);

  return (
    <div className="space-y-8">
      <header className="scroll-mt-[92px]">
        <h2
          ref={feedTitleRef}
          className="font-[family-name:var(--font-family-display)] text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl"
        >
          {feedTitle}
        </h2>
      </header>

      <HubGamesFeedCarousel {...carouselProps} scrollAnchorRef={feedTitleRef} />
    </div>
  );
};
