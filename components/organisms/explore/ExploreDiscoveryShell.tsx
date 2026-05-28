import { HomeStage } from "@/components/atoms/home/HomeStage";
import { ExploreDeskTabs } from "@/components/molecules/explore/ExploreDeskTabs";
import { ExploreFilterPanel } from "@/components/molecules/explore/ExploreFilterPanel";
import { ExploreSortChips } from "@/components/molecules/explore/ExploreSortChips";
import { HubGamesFeed } from "@/components/organisms/hub/HubGamesFeed";
import type { getMessages } from "@/lang/getMessages";
import type { Locale } from "@/lang/locales";
import type { ExploreDesk } from "@/lib/explore-desk";
import { exploreDeskToHubSlug } from "@/lib/explore-desk";
import type { ExploreFilters } from "@/lib/explore-filters";
import { fetchRawgGenres } from "@/lib/rawg/rawg-fetch";

export type ExploreDiscoveryShellProps = {
  locale: Locale;
  desk: ExploreDesk;
  filters: ExploreFilters;
  messages: Awaited<ReturnType<typeof getMessages>>;
};

export const ExploreDiscoveryShell = async ({
  locale,
  desk,
  filters,
  messages,
}: ExploreDiscoveryShellProps) => {
  const hubSlug = exploreDeskToHubSlug(desk);
  const { explore } = messages;
  const genresPayload = await fetchRawgGenres();
  const genreOptions = (genresPayload?.results ?? [])
    .slice(0, 24)
    .map((genre) => ({ id: genre.id, label: genre.name }));

  const deskLabels = Object.fromEntries(
    (Object.keys(explore.desks) as ExploreDesk[]).map((key) => [
      key,
      explore.desks[key].title,
    ]),
  ) as Record<ExploreDesk, string>;

  const filterCopy = {
    title: explore.filters.title,
    genreLabel: explore.filters.genreLabel,
    playtimeLabel: explore.filters.playtimeLabel,
    yearLabel: explore.filters.yearLabel,
    metacriticLabel: explore.filters.metacriticLabel,
    searchLabel: explore.filters.searchLabel,
    searchPlaceholder: explore.filters.searchPlaceholder,
    clear: explore.filters.clear,
    apply: explore.filters.apply,
    playtimeOptions: explore.filters.playtimeOptions,
    genreOptions,
  };

  return (
    <>
      <HomeStage className="space-y-4 pb-6">
        <ExploreDeskTabs
          locale={locale}
          activeDesk={desk}
          filters={filters}
          labels={deskLabels}
        />
        <ExploreSortChips
          locale={locale}
          desk={desk}
          filters={filters}
          sortLabels={explore.filters.sortOptions}
          ariaLabel={explore.filters.sortAria}
        />
      </HomeStage>

      <HomeStage>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <ExploreFilterPanel
                locale={locale}
                desk={desk}
                filters={filters}
                copy={filterCopy}
                variant="sidebar"
              />
            </div>
          </div>

          <div className="min-w-0 space-y-6">
            <div className="lg:hidden">
              <ExploreFilterPanel
                locale={locale}
                desk={desk}
                filters={filters}
                copy={filterCopy}
                variant="drawer"
              />
            </div>

            <HubGamesFeed
              slug={hubSlug}
              locale={locale}
              messages={messages}
              filters={filters}
              embedded
            />
          </div>
        </div>
      </HomeStage>
    </>
  );
};
