import {
  HomeNewReleasesExperience,
  type HomeNewReleasesExperienceProps,
} from "@/components/organisms/home/HomeNewReleasesExperience";
import type { HomeNewReleasesCarouselLabels } from "@/components/organisms/home/HomeNewReleasesPagedGrid";
import type { HomeNewReleasesFilterBarCopy } from "@/components/molecules/home/HomeNewReleasesFilterBar";
import type { HomeNewReleaseCardCopy } from "@/components/molecules/home/HomeNewReleaseCard";
import type { HomeNewReleasesHeroCopy } from "@/components/organisms/home/HomeNewReleasesHero";
import type { HomeNewReleasesGenreOption } from "@/components/molecules/home/HomeNewReleasesFilterBar";
import type { NewReleasesFilterValue } from "@/lib/rawg/new-releases-filters";
import type { Locale } from "@/lang/locales";
import type { NewReleaseGameCard } from "@/types/new-release-game";

export type HomeNewReleasesSectionCopy = HomeNewReleasesHeroCopy &
  Omit<HomeNewReleaseCardCopy, "externalAria"> & {
    spotlight: { eyebrow: string };
    filters: HomeNewReleasesFilterBarCopy;
    carousel: Omit<HomeNewReleasesCarouselLabels, "listAria">;
    a11y: {
      section: string;
      list: string;
      external: string;
      cardImage: string;
    };
  };

export type HomeNewReleasesSectionProps = {
  locale: Locale;
  slides: NewReleaseGameCard[][];
  totalGameCount: number;
  genres: HomeNewReleasesGenreOption[];
  currentFilter: NewReleasesFilterValue;
  currentGenreId?: number;
  copy: HomeNewReleasesSectionCopy;
  className?: string;
};

export const HomeNewReleasesSection = ({
  locale,
  slides,
  totalGameCount,
  genres,
  currentFilter,
  currentGenreId,
  copy,
  className,
}: HomeNewReleasesSectionProps) => {
  const experienceProps: HomeNewReleasesExperienceProps = {
    locale,
    slides,
    totalGameCount,
    genres,
    currentFilter,
    currentGenreId,
    className,
    sectionAriaLabel: copy.a11y.section,
    carouselLabels: {
      ...copy.carousel,
      listAria: copy.a11y.list,
    },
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
      playtimeMain: copy.playtimeMain,
      playtimeExtras: copy.playtimeExtras,
      playtimeCompletionist: copy.playtimeCompletionist,
      community: copy.community,
      userRating: copy.userRating,
      released: copy.released,
      ratingsCountTemplate: copy.ratingsCountTemplate,
      statusChips: copy.statusChips,
      newBadge: copy.newBadge,
      trendingBadge: copy.trendingBadge,
      externalAria: copy.a11y.external,
    },
    spotlightCopy: {
      eyebrow: copy.spotlight.eyebrow,
      metacritic: copy.metacritic,
      playtimeMain: copy.playtimeMain,
      playtimeExtras: copy.playtimeExtras,
      playtimeCompletionist: copy.playtimeCompletionist,
      community: copy.community,
      userRating: copy.userRating,
      released: copy.released,
      ratingsCountTemplate: copy.ratingsCountTemplate,
      ctaLabel: copy.ctaLabel,
      externalAria: copy.a11y.external,
      statusChips: copy.statusChips,
    },
  };

  return <HomeNewReleasesExperience {...experienceProps} />;
};
