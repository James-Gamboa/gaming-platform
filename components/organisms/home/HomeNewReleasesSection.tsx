import {
  HomeNewReleasesExperience,
  type HomeNewReleasesExperienceProps,
} from "@/components/organisms/home/HomeNewReleasesExperience";
import type { HomeNewReleasesFilterBarCopy } from "@/components/molecules/home/HomeNewReleasesFilterBar";
import type { HomeNewReleaseCardCopy } from "@/components/molecules/home/HomeNewReleaseCard";
import type { HomeNewReleasesHeroCopy } from "@/components/organisms/home/HomeNewReleasesHero";
import type { HomeNewReleasesGenreOption } from "@/components/molecules/home/HomeNewReleasesFilterBar";
import type { NewReleasesFilterValue } from "@/lib/rawg/new-releases-filters";
import type { Locale } from "@/lang/locales";
import type { NewReleaseGameCard } from "@/types/new-release-game";
export type HomeNewReleasesSectionCopy = HomeNewReleasesHeroCopy &
  Omit<HomeNewReleaseCardCopy, "externalAria"> & {
    filters: HomeNewReleasesFilterBarCopy;
    a11y: {
      section: string;
      list: string;
      external: string;
      cardImage: string;
    };
  };

export type HomeNewReleasesSectionProps = {
  locale: Locale;
  games: NewReleaseGameCard[];
  genres: HomeNewReleasesGenreOption[];
  currentFilter: NewReleasesFilterValue;
  currentGenreId?: number;
  copy: HomeNewReleasesSectionCopy;
  className?: string;
};

export const HomeNewReleasesSection = ({
  locale,
  games,
  genres,
  currentFilter,
  currentGenreId,
  copy,
  className,
}: HomeNewReleasesSectionProps) => {
  const experienceProps: HomeNewReleasesExperienceProps = {
    locale,
    games,
    genres,
    currentFilter,
    currentGenreId,
    className,
    sectionAriaLabel: copy.a11y.section,
    listAriaLabel: copy.a11y.list,
    heroCopy: {
      title: copy.title,
      subtitle: copy.subtitle,
      badgeLive: copy.badgeLive,
      badgeWeekly: copy.badgeWeekly,
    },
    filterCopy: copy.filters,
    cardCopy: {
      ctaLabel: copy.ctaLabel,
      metacritic: copy.metacritic,
      userRating: copy.userRating,
      released: copy.released,
      ratingsCountTemplate: copy.ratingsCountTemplate,
      statusChips: copy.statusChips,
      newBadge: copy.newBadge,
      trendingBadge: copy.trendingBadge,
      externalAria: copy.a11y.external,
    },
  };

  return <HomeNewReleasesExperience {...experienceProps} />;
};
