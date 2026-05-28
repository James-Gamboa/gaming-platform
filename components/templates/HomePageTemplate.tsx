import { Suspense } from "react";

import { JamesXpMark } from "@/components/atoms/svg/JamesXpMark";
import { HomeDiscoveryRail } from "@/components/organisms/home/HomeDiscoveryRail";
import { HomeFeaturedPortal } from "@/components/organisms/home/HomeFeaturedPortal";
import { HomeFooter } from "@/components/organisms/home/HomeFooter";
import { HomeGamingNewsPortal } from "@/components/organisms/home/HomeGamingNewsPortal";
import { HomeHeader } from "@/components/organisms/home/HomeHeader";
import { HomeHero } from "@/components/organisms/home/HomeHero";
import { HomeNewReleasesPortal } from "@/components/organisms/home/HomeNewReleasesPortal";
import { HomeNewReleasesSectionSkeleton } from "@/components/organisms/home/HomeNewReleasesSectionSkeleton";
import { HomeNewsSectionSkeleton } from "@/components/organisms/home/HomeNewsSectionSkeleton";
import { HomeTrendingPortal } from "@/components/organisms/home/HomeTrendingPortal";
import { HomeTrendingSectionSkeleton } from "@/components/organisms/home/HomeTrendingSectionSkeleton";
import type { getMessages } from "@/lang/getMessages";
import { EXPLORE_DESK_VALUES, type ExploreDesk } from "@/lib/explore-desk";
import type { NewReleasesFilterValue } from "@/lib/rawg/new-releases-filters";
import type { Locale } from "@/lang/locales";

export type HomePageTemplateProps = {
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
  releasesFilter: NewReleasesFilterValue;
  releasesGenreId?: number;
};

export const HomePageTemplate = ({
  locale,
  messages,
  releasesFilter,
  releasesGenreId,
}: HomePageTemplateProps) => {
  const { home, common } = messages;
  const brandMark = <JamesXpMark />;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[var(--color-background-surface)] text-[var(--color-text-primary)]">
      <HomeHeader locale={locale} messages={messages} brandMark={brandMark} />
      <main className="w-full">
        <Suspense fallback={null}>
          <HomeHero locale={locale} copy={home.hero} />
        </Suspense>
        <Suspense
          fallback={
            <HomeNewsSectionSkeleton ariaLabel={home.gamingNews.a11y.loading} />
          }
        >
          <HomeGamingNewsPortal locale={locale} messages={messages} />
        </Suspense>
        <Suspense
          fallback={
            <HomeTrendingSectionSkeleton
              ariaLabel={home.trending.a11y.loading}
            />
          }
        >
          <HomeTrendingPortal locale={locale} messages={messages} />
        </Suspense>
        <Suspense fallback={null}>
          <HomeFeaturedPortal messages={messages} />
        </Suspense>
        <HomeDiscoveryRail
          locale={locale}
          title={home.discoveryRail.title}
          deskLabels={Object.fromEntries(
            EXPLORE_DESK_VALUES.map((desk: ExploreDesk) => [
              desk,
              messages.explore.desks[desk].label,
            ]),
          ) as Record<ExploreDesk, string>}
        />
        <Suspense
          fallback={
            <HomeNewReleasesSectionSkeleton
              ariaLabel={home.newReleases.a11y.loading}
            />
          }
        >
          <HomeNewReleasesPortal
            locale={locale}
            messages={messages}
            filter={releasesFilter}
            genreId={releasesGenreId}
          />
        </Suspense>
      </main>
      <HomeFooter
        locale={locale}
        brandName={common.appName}
        brandMark={brandMark}
        copy={{
          linksColumnTitle: home.footer.linksColumnTitle,
          siteSummary: home.footer.siteSummary,
          sourcesColumnTitle: home.footer.sourcesColumnTitle,
          sourcesBody: home.footer.sourcesBody,
          links: home.footer.links,
          copyright: home.footer.copyright,
          motion: common.motion,
          a11y: home.footer.a11y,
        }}
      />
    </div>
  );
};
