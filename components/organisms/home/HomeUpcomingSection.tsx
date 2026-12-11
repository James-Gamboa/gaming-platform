import { HomeStage } from "@/components/atoms/home/HomeStage";
import { HomeSeeAllLink } from "@/components/molecules/home/HomeSeeAllLink";
import { HomeUpcomingCard } from "@/components/molecules/home/HomeUpcomingCard";
import { cn } from "@/lib/utils";
import type { UpcomingGameCard } from "@/types/upcoming-game";

export type HomeUpcomingSectionProps = {
  games: UpcomingGameCard[];
  copy: {
    title: string;
    seeAll: string;
    a11y: {
      section: string;
      seeAllUpcoming: string;
      cardImage: string;
    };
  };
  seeAllHref: string;
  className?: string;
};

export const HomeUpcomingSection = ({
  games,
  copy,
  seeAllHref,
  className,
}: HomeUpcomingSectionProps) => {
  return (
    <section
      id="upcoming"
      aria-label={copy.a11y.section}
      className={cn("w-full py-16 sm:py-20 lg:py-24", className)}
    >
      <HomeStage>
        <div className="flex w-full flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <h2 className="w-full font-[family-name:var(--font-family-display)] text-[1.75rem] font-bold leading-[187.5%] text-[var(--color-text-primary)] sm:text-[31px] sm:leading-[187.5%]">
            {copy.title}
          </h2>
          <HomeSeeAllLink
            href={seeAllHref}
            label={copy.seeAll}
            ariaLabel={copy.a11y.seeAllUpcoming}
            className="shrink-0 self-start sm:self-center"
          />
        </div>
        <div className="mt-8 grid w-full grid-cols-1 gap-x-[47px] gap-y-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {games.map((game) => (
            <HomeUpcomingCard
              key={game.id}
              href={game.href}
              imageSrc={game.coverSrc}
              title={game.title}
              imageAlt={game.coverAlt}
              releaseLabel={game.releaseLabel}
            />
          ))}
        </div>
      </HomeStage>
    </section>
  );
};
