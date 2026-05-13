import { Suspense } from "react";

import { JamesXpMark } from "@/components/atoms/svg/JamesXpMark";
import { HomeFeaturedPortal } from "@/components/organisms/home/HomeFeaturedPortal";
import { HomeFooter } from "@/components/organisms/home/HomeFooter";
import { HomeGamingNewsPortal } from "@/components/organisms/home/HomeGamingNewsPortal";
import { HomeGamingShowcasePortal } from "@/components/organisms/home/HomeGamingShowcasePortal";
import { HomeHeader } from "@/components/organisms/home/HomeHeader";
import { HomeHero } from "@/components/organisms/home/HomeHero";
import { HomeIntroStatement } from "@/components/organisms/home/HomeIntroStatement";
import { HomeNewReleasesPortal } from "@/components/organisms/home/HomeNewReleasesPortal";
import { HomeNewReleasesSectionSkeleton } from "@/components/organisms/home/HomeNewReleasesSectionSkeleton";
import { HomeNewsletterSection } from "@/components/organisms/home/HomeNewsletterSection";
import { HomeNewsSectionSkeleton } from "@/components/organisms/home/HomeNewsSectionSkeleton";
import { HomeStorySection } from "@/components/organisms/home/HomeStorySection";
import { HomeTrendingPortal } from "@/components/organisms/home/HomeTrendingPortal";
import { HomeTrendingSectionSkeleton } from "@/components/organisms/home/HomeTrendingSectionSkeleton";
import type { getMessages } from "@/lang/getMessages";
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
  const brandMark = <JamesXpMark className="size-9 sm:size-10" />;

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
        <HomeIntroStatement statement={home.intro.statement} />
        <Suspense fallback={null}>
          <HomeFeaturedPortal messages={messages} />
        </Suspense>
        <HomeStorySection
          title={home.story.title}
          body={home.story.body}
          decorAriaLabel={home.story.a11y.decor}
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
        <Suspense fallback={null}>
          <HomeGamingShowcasePortal locale={locale} messages={messages} />
        </Suspense>
        <HomeNewsletterSection copy={home.newsletter} />
      </main>
      <HomeFooter
        locale={locale}
        brandName={common.appName}
        brandMark={brandMark}
        copy={{
          linksColumnTitle: home.footer.linksColumnTitle,
          aboutBody: home.footer.aboutBody,
          midBody: home.footer.midBody,
          contactTitle: home.footer.contactTitle,
          contactBody: home.footer.contactBody,
          phone: home.footer.phone,
          brandHandle: home.footer.brandHandle,
          links: home.footer.links,
          copyright: home.footer.copyright,
          a11y: home.footer.a11y,
        }}
      />
    </div>
  );
};
