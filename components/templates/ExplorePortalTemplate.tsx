import Link from "next/link";
import { Suspense } from "react";

import { JamesXpMark } from "@/components/atoms/svg/JamesXpMark";
import { HomeStage } from "@/components/atoms/home/HomeStage";
import { ExploreDeskToolbar, type ExploreDeskOption } from "@/components/molecules/explore/ExploreDeskToolbar";
import { HomeFooter } from "@/components/organisms/home/HomeFooter";
import { HomeHeader } from "@/components/organisms/home/HomeHeader";
import { HubGamesFeed } from "@/components/organisms/hub/HubGamesFeed";
import { HubGamesFeedSkeleton } from "@/components/organisms/hub/HubGamesFeedSkeleton";
import { buttonVariants } from "@/components/ui/button-variants";
import type { getMessages } from "@/lang/getMessages";
import type { Locale } from "@/lang/locales";
import { exploreDeskToHubSlug, type ExploreDesk } from "@/lib/explore-desk";
import { buildHomeNavHref } from "@/lib/home-nav";
import { cn } from "@/lib/utils";
import type { HubDeskSlug } from "@/types/hub-desk";

export type ExplorePortalTemplateProps = {
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
  desk: ExploreDesk;
};

const deskOptions = (
  messages: Awaited<ReturnType<typeof getMessages>>,
): ExploreDeskOption[] => {
  const d = messages.explore.desks;
  return [
    { value: "trends", label: d.trends.label },
    { value: "esports", label: d.esports.label },
    { value: "top-games", label: d["top-games"].label },
    { value: "new-releases", label: d["new-releases"].label },
    { value: "community", label: d.community.label },
  ];
};

export const ExplorePortalTemplate = ({
  locale,
  messages,
  desk,
}: ExplorePortalTemplateProps) => {
  const { home, common, explore } = messages;
  const hubSlug: HubDeskSlug = exploreDeskToHubSlug(desk);
  const brandMark = <JamesXpMark className="size-9 sm:size-10" />;
  const deskMeta = explore.desks[desk];

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[var(--color-background-surface)] text-[var(--color-text-primary)]">
      <HomeHeader locale={locale} messages={messages} brandMark={brandMark} />
      <main className="w-full">
        <section className="border-b border-[var(--color-border)]/25 bg-[var(--color-overlay-dark-medium)] py-12 sm:py-16">
          <HomeStage>
            <div className="flex w-full flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-text-accent)]">
                  {explore.pageEyebrow}
                </p>
                <h1 className="font-[family-name:var(--font-family-sans)] text-3xl font-bold leading-tight sm:text-4xl">
                  {deskMeta.title}
                </h1>
                <p className="text-base leading-relaxed text-[var(--color-text-primary)]/90 sm:text-lg">
                  {deskMeta.intro}
                </p>
                <Link
                  href={buildHomeNavHref(locale, "top")}
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "inline-flex h-11 rounded-full border-0 bg-[var(--color-brand-primary)] px-8 text-[var(--color-text-primary)] hover:bg-[var(--color-brand-accent)]",
                  )}
                >
                  {explore.ctaHome}
                </Link>
              </div>
              <ExploreDeskToolbar
                locale={locale}
                currentDesk={desk}
                options={deskOptions(messages)}
                filterLabel={explore.filterLabel}
                ariaLabel={explore.filterAria}
              />
            </div>
          </HomeStage>
        </section>
        <section
          aria-labelledby="explore-feed-heading"
          className="border-b border-[var(--color-border)]/20 bg-[var(--color-background-surface)] py-12 sm:py-16"
        >
          <span id="explore-feed-heading" className="sr-only">
            {messages.hubCommon.a11y.feedSection}
          </span>
          <Suspense fallback={<HubGamesFeedSkeleton />}>
            <HubGamesFeed slug={hubSlug} locale={locale} messages={messages} />
          </Suspense>
        </section>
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
