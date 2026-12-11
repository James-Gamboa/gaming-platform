import { Suspense } from "react";

import { JamesplayMark } from "@/components/atoms/svg/JamesplayMark";
import { HomeFooter } from "@/components/organisms/home/HomeFooter";
import { HomeHeader } from "@/components/organisms/home/HomeHeader";
import { SearchPageExperience } from "@/components/organisms/search/SearchPageExperience";
import type { getMessages } from "@/lang/getMessages";
import type { PlatformSearchResponse } from "@/types/platform-search";
import type { Locale } from "@/lang/locales";

export type SearchPageTemplateProps = {
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
  initialQuery: string;
  initialPayload: PlatformSearchResponse;
};

export const SearchPageTemplate = ({
  locale,
  messages,
  initialQuery,
  initialPayload,
}: SearchPageTemplateProps) => {
  const { home, common } = messages;
  const brandMark = <JamesplayMark />;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[var(--color-background-surface)] text-[var(--color-text-primary)]">
      <Suspense fallback={null}>
        <HomeHeader locale={locale} messages={messages} brandMark={brandMark} />
      </Suspense>
      <main className="w-full py-10 sm:py-14">
        <SearchPageExperience
          locale={locale}
          labels={common.search}
          pageCopy={common.searchPage}
          initialQuery={initialQuery}
          initialPayload={initialPayload}
        />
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
