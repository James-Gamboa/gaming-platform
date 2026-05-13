import type { ReactNode } from "react";

import type { getMessages } from "@/lang/getMessages";
import { SiteHeaderNav } from "@/components/molecules/home/SiteHeaderNav";
import { HomeStage } from "@/components/atoms/home/HomeStage";
import {
  buildCommunityPath,
  buildEsportsPath,
  buildGuidesPath,
  buildHomeNavHref,
  buildNewsPath,
  buildReviewsPath,
  buildReleasesHubPath,
  buildTopGamesPath,
  buildTrendingHubPath,
  buildUpcomingPath,
} from "@/lib/home-nav";
import type { Locale } from "@/lang/locales";

export type HomeMessagesBundle = Awaited<ReturnType<typeof getMessages>>;

export type HomeHeaderProps = {
  locale: Locale;
  messages: HomeMessagesBundle;
  brandMark?: ReactNode;
};

export const HomeHeader = ({
  locale,
  messages,
  brandMark,
}: HomeHeaderProps) => {
  const { home, common } = messages;

  const links = [
    { href: `/${locale}`, label: home.nav.home },
    { href: buildNewsPath(locale), label: home.nav.news },
    { href: buildTrendingHubPath(locale), label: home.nav.trending },
    { href: buildReviewsPath(locale), label: home.nav.reviews },
    { href: buildUpcomingPath(locale), label: home.nav.upcoming },
    { href: buildEsportsPath(locale), label: home.nav.esports },
    { href: buildGuidesPath(locale), label: home.nav.guides },
    { href: buildTopGamesPath(locale), label: home.nav.topGames },
    { href: buildReleasesHubPath(locale), label: home.nav.releases },
    { href: buildCommunityPath(locale), label: home.nav.community },
    { href: buildHomeNavHref(locale, "about"), label: home.nav.about },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--color-border)]/20 bg-[var(--color-overlay-dark-medium)] backdrop-blur-[var(--blur-backdrop-strong)]">
      <HomeStage>
        <div className="flex w-full min-h-16 items-center py-3 sm:min-h-[72px] sm:py-4">
          <SiteHeaderNav
            locale={locale}
            brandLabel={common.appName}
            brandMark={brandMark}
            links={links}
            desktopHeadCount={6}
            moreMenuLabel={home.nav.more}
            moreMenuAriaLabel={home.nav.a11y.moreMenu}
            contactHref={buildHomeNavHref(locale, "contact")}
            contactLabel={home.nav.contactCta}
            a11y={{
              brandLink: home.nav.a11y.brandLink,
              contactCta: home.nav.a11y.contactCta,
              openMenu: home.nav.a11y.openMenu,
              closeMenu: home.nav.a11y.closeMenu,
              primaryNav: home.nav.a11y.primary,
            }}
            language={{
              navAriaLabel: common.a11y.languageSwitcherNav,
              currentLanguagePrefix: common.a11y.languageCurrent,
              switchLanguagePrefix: common.a11y.languageSwitchTo,
            }}
          />
        </div>
      </HomeStage>
    </header>
  );
};
