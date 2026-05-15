import { HomeStage } from "@/components/atoms/home/HomeStage";
import { HomeSeeAllLink } from "@/components/molecules/home/HomeSeeAllLink";
import { HomeTrendingCard } from "@/components/molecules/home/HomeTrendingCard";
import { buildNewsPath } from "@/lib/home-nav";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lang/locales";
import type { TrendingGameCard } from "@/types/trending-game";

export type HomeTrendingSectionProps = {
  locale: Locale;
  games: TrendingGameCard[];
  copy: {
    title: string;
    seeAll: string;
    a11y: {
      section: string;
      seeAllTrending: string;
      cardImage: string;
      metric: string;
    };
  };
  className?: string;
};

export const HomeTrendingSection = ({
  locale,
  games,
  copy,
  className,
}: HomeTrendingSectionProps) => {
  return (
    <section
      id="trending"
      aria-label={copy.a11y.section}
      className={cn("w-full py-16 sm:py-20 lg:py-24", className)}
    >
      <HomeStage>
        <div className="flex w-full flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <h2 className="w-full font-[family-name:var(--font-family-alt)] text-[1.75rem] font-bold leading-[187.5%] text-[var(--color-text-primary)] sm:text-[31px] sm:leading-[187.5%]">
            {copy.title}
          </h2>
          <HomeSeeAllLink
            href={buildNewsPath(locale)}
            label={copy.seeAll}
            ariaLabel={copy.a11y.seeAllTrending}
            className="shrink-0 self-start sm:self-center"
          />
        </div>
        <div className="mt-8 grid w-full grid-cols-1 gap-x-[47px] gap-y-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {games.map((game) => (
            <HomeTrendingCard
              key={game.id}
              href={game.href}
              imageSrc={game.coverSrc}
              title={game.title}
              metricLabel={game.metricLabel}
              imageAlt={game.coverAlt}
              metricAriaLabel={copy.a11y.metric}
            />
          ))}
        </div>
      </HomeStage>
    </section>
  );
};
