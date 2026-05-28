import type { JSX, ReactNode } from "react";

import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { HomeStage } from "@/components/atoms/home/HomeStage";
import { HubGamesDeskFeedSection } from "@/components/organisms/hub/HubGamesDeskFeedSection";
import type { getMessages } from "@/lang/getMessages";
import type { Locale } from "@/lang/locales";
import type { ExploreFilters } from "@/lib/explore-filters";
import { fetchHubCarouselSlides } from "@/lib/rawg/hub-carousel-slides";
import { hasRawgCredentials } from "@/lib/rawg/rawg-fetch";
import type { HubDeskSlug } from "@/types/hub-desk";

export type HubGamesFeedProps = {
  slug: HubDeskSlug;
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
  filters?: ExploreFilters;
  /** When true, omits outer stage wrapper (parent provides layout). */
  embedded?: boolean;
};

export const HubGamesFeed = async ({
  slug,
  locale,
  messages,
  filters,
  embedded = false,
}: HubGamesFeedProps): Promise<JSX.Element> => {
  const common = messages.hubCommon;
  const hub = messages.hub[slug];

  const wrapStage = (node: ReactNode): JSX.Element =>
    embedded ? <>{node}</> : <HomeStage>{node}</HomeStage>;

  if (!hasRawgCredentials()) {
    return wrapStage(
        <div
          role="status"
          className="rounded-2xl border border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)]/50 p-8 text-center"
        >
          <p className="text-lg font-semibold text-[var(--color-text-primary)]">
            {common.missingKeyTitle}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-primary)]/80">
            {common.missingKeyBody}
          </p>
        </div>,
    );
  }

  const slides = await fetchHubCarouselSlides(slug, filters);

  if (slides === null) {
    return wrapStage(
        <div
          role="alert"
          className="rounded-2xl border border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)]/50 p-8 text-center"
        >
          <p className="text-lg font-semibold text-[var(--color-text-primary)]">
            {common.errorTitle}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-primary)]/80">
            {common.errorBody}
          </p>
        </div>,
    );
  }

  const firstSlide = slides[0] ?? [];

  if (firstSlide.length === 0) {
    return wrapStage(
        <div className="space-y-4">
          <header>
            <h2 className="font-[family-name:var(--font-family-display)] text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
              {hub.feedTitle}
            </h2>
          </header>
          <div
            role="status"
            className="rounded-2xl border border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)]/50 p-8 text-center"
          >
            <p className="text-lg font-semibold text-[var(--color-text-primary)]">
              {common.emptyTitle}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-primary)]/80">
              {common.emptyBody}
            </p>
          </div>
        </div>,
    );
  }

  return wrapStage(
    <ScrollReveal y={34} duration={0.85}>
      <HubGamesDeskFeedSection
          feedTitle={hub.feedTitle}
          locale={locale}
          slides={slides}
          cardLabels={{
            viewGame: common.viewGame,
            userRating: common.userRating,
            metacritic: common.metacritic,
            playtimeMain: common.playtimeMain,
            playtimeExtras: common.playtimeExtras,
            playtimeCompletionist: common.playtimeCompletionist,
            community: common.community,
            released: common.released,
          }}
          labels={{
            gameListAria: common.a11y.gameList,
            prev: common.carouselPrev,
            next: common.carouselNext,
            dotsGroup: common.carouselDotsGroup,
            goToSlide: common.carouselGoToSlide,
            numeric: common.carouselNumeric,
          }}
        />
    </ScrollReveal>,
  );
};
