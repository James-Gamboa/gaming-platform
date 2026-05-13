import Link from "next/link";
import { Suspense } from "react";

import { JamesXpMark } from "@/components/atoms/svg/JamesXpMark";
import { HomeStage } from "@/components/atoms/home/HomeStage";
import { HomeFooter } from "@/components/organisms/home/HomeFooter";
import { HomeHeader } from "@/components/organisms/home/HomeHeader";
import { HubGamesFeed } from "@/components/organisms/hub/HubGamesFeed";
import { HubGamesFeedSkeleton } from "@/components/organisms/hub/HubGamesFeedSkeleton";
import { buttonVariants } from "@/components/ui/button-variants";
import type { HubDeskSlug } from "@/types/hub-desk";
import type { getMessages } from "@/lang/getMessages";
import type { Locale } from "@/lang/locales";
import { cn } from "@/lib/utils";

export type HubDeskTemplateProps = {
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
  slug: HubDeskSlug;
};

export const HubDeskTemplate = ({
  locale,
  messages,
  slug,
}: HubDeskTemplateProps) => {
  const { home, common } = messages;
  const hub = messages.hub[slug];
  const brandMark = <JamesXpMark className="size-9 sm:size-10" />;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[var(--color-background-surface)] text-[var(--color-text-primary)]">
      <HomeHeader locale={locale} messages={messages} brandMark={brandMark} />
      <main className="w-full">
        <section className="border-b border-[var(--color-border)]/25 bg-[var(--color-overlay-dark-medium)] py-14 sm:py-20">
          <HomeStage>
            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-text-accent)]">
                JamesXP
              </p>
              <h1 className="font-[family-name:var(--font-family-sans)] text-3xl font-bold leading-tight sm:text-4xl">
                {hub.title}
              </h1>
              <p className="text-base leading-relaxed text-[var(--color-text-primary)]/90 sm:text-lg">
                {hub.body}
              </p>
              <Link
                href={`/${locale}`}
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "inline-flex h-11 rounded-full border-0 bg-[var(--color-brand-primary)] px-8 text-[var(--color-text-primary)] hover:bg-[var(--color-brand-accent)]",
                )}
              >
                {hub.ctaHome}
              </Link>
            </div>
          </HomeStage>
        </section>
        <section
          aria-labelledby={`hub-feed-${slug}`}
          className="border-b border-[var(--color-border)]/20 bg-[var(--color-background-surface)] py-12 sm:py-16"
        >
          <span id={`hub-feed-${slug}`} className="sr-only">
            {messages.hubCommon.a11y.feedSection}
          </span>
          <Suspense fallback={<HubGamesFeedSkeleton />}>
            <HubGamesFeed slug={slug} locale={locale} messages={messages} />
          </Suspense>
        </section>
      </main>
      <HomeFooter
        locale={locale}
        brandName={common.appName}
        brandMark={brandMark}
        copy={{
          aboutTitle: home.footer.aboutTitle,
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
