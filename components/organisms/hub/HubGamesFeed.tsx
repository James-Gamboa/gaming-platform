import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { HomeStage } from "@/components/atoms/home/HomeStage";
import { HubGamesFeedCarousel } from "@/components/organisms/hub/HubGamesFeedCarousel";
import type { getMessages } from "@/lang/getMessages";
import type { Locale } from "@/lang/locales";
import { fetchHubCarouselSlides } from "@/lib/rawg/hub-carousel-slides";
import { hasRawgCredentials } from "@/lib/rawg/rawg-fetch";
import type { HubDeskSlug } from "@/types/hub-desk";

export type HubGamesFeedProps = {
  slug: HubDeskSlug;
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
};

export const HubGamesFeed = async ({
  slug,
  locale,
  messages,
}: HubGamesFeedProps) => {
  const common = messages.hubCommon;
  const hub = messages.hub[slug];

  if (!hasRawgCredentials()) {
    return (
      <HomeStage>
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
        </div>
      </HomeStage>
    );
  }

  const slides = await fetchHubCarouselSlides(slug);

  if (slides === null) {
    return (
      <HomeStage>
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
        </div>
      </HomeStage>
    );
  }

  const firstSlide = slides[0] ?? [];

  if (firstSlide.length === 0) {
    return (
      <HomeStage>
        <div className="space-y-4">
          <header className="max-w-3xl space-y-2">
            <h2 className="font-[family-name:var(--font-family-sans)] text-2xl font-bold text-[var(--color-text-primary)] sm:text-3xl">
              {hub.feedTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--color-text-primary)]/85 sm:text-base">
              {hub.feedSubtitle}
            </p>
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
        </div>
      </HomeStage>
    );
  }

  return (
    <HomeStage>
      <ScrollReveal y={34} duration={0.85}>
        <div className="space-y-8">
          <header className="max-w-3xl space-y-2">
            <h2 className="font-[family-name:var(--font-family-sans)] text-2xl font-bold text-[var(--color-text-primary)] sm:text-3xl">
              {hub.feedTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--color-text-primary)]/85 sm:text-base">
              {hub.feedSubtitle}
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">
              {common.dataAttribution}
            </p>
          </header>

          <HubGamesFeedCarousel
            locale={locale}
            slides={slides}
            cardLabels={{
              viewGame: common.viewGame,
              userRating: common.userRating,
              metacritic: common.metacritic,
              released: common.released,
              ratingsCountTemplate: common.ratingsCount,
            }}
            labels={{
              gameListAria: common.a11y.gameList,
              carouselPrev: common.carouselPrev,
              carouselNext: common.carouselNext,
              carouselDotsGroup: common.carouselDotsGroup,
              carouselGoToSlide: common.carouselGoToSlide,
              carouselNumeric: common.carouselNumeric,
            }}
          />
        </div>
      </ScrollReveal>
    </HomeStage>
  );
};
