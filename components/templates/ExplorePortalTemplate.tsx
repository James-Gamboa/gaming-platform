import { JamesplayMark } from "@/components/atoms/svg/JamesplayMark";
import { HomeStage } from "@/components/atoms/home/HomeStage";
import { ExploreDiscoveryShell } from "@/components/organisms/explore/ExploreDiscoveryShell";
import { HomeFooter } from "@/components/organisms/home/HomeFooter";
import { HomeHeader } from "@/components/organisms/home/HomeHeader";
import type { getMessages } from "@/lang/getMessages";
import type { Locale } from "@/lang/locales";
import type { ExploreDesk } from "@/lib/explore-desk";
import type { ExploreFilters } from "@/lib/explore-filters";

export type ExplorePortalTemplateProps = {
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
  desk: ExploreDesk;
  filters: ExploreFilters;
};

export const ExplorePortalTemplate = ({
  locale,
  messages,
  desk,
  filters,
}: ExplorePortalTemplateProps) => {
  const { home, common, explore } = messages;
  const brandMark = <JamesplayMark />;
  const deskMeta = explore.desks[desk];

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[var(--color-background-surface)] text-[var(--color-text-primary)]">
      <HomeHeader locale={locale} messages={messages} brandMark={brandMark} />
      <main className="w-full">
        <section className="relative overflow-hidden border-b border-[var(--color-border)]/25 bg-[image:var(--gradient-hero-cinematic)] py-14 sm:py-20">
          <div
            className="pointer-events-none absolute inset-0 bg-[image:var(--gradient-section-fade)] opacity-60"
            aria-hidden
          />
          <HomeStage className="relative">
            <div className="max-w-3xl">
              <h1 className="font-[family-name:var(--font-family-display)] text-4xl font-bold leading-[1.05] text-[var(--color-text-primary)] sm:text-5xl">
                {deskMeta.title}
              </h1>
            </div>
          </HomeStage>
        </section>

        <section
          aria-labelledby="explore-feed-heading"
          className="bg-[var(--color-background-surface)] py-12 sm:py-16"
        >
          <span id="explore-feed-heading" className="sr-only">
            {messages.hubCommon.a11y.feedSection}
          </span>
          <ExploreDiscoveryShell
            locale={locale}
            desk={desk}
            filters={filters}
            messages={messages}
          />
        </section>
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
