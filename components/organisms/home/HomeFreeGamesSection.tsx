import { HomeStage } from "@/components/atoms/home/HomeStage";
import { HomeFreeGameCard } from "@/components/molecules/home/HomeFreeGameCard";
import { HomeLiveSectionHeading } from "@/components/molecules/home/HomeLiveSectionHeading";
import type { EpicFreeGame } from "@/lib/live-sources/epic-free-games";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lang/locales";

export type HomeFreeGamesSectionProps = {
  locale: Locale;
  games: EpicFreeGame[];
  copy: {
    title: string;
    attribution: string;
    freeNow: string;
    nextWeek: string;
    /** Contains `{date}`. */
    freeUntilTemplate: string;
    /** Contains `{date}`. */
    freeFromTemplate: string;
    /** Contains `{title}`. */
    cardImage: string;
    a11y: { section: string; opensInNewTab: string };
  };
  className?: string;
};

export const HomeFreeGamesSection = ({
  locale,
  games,
  copy,
  className,
}: HomeFreeGamesSectionProps) => {
  if (games.length === 0) {
    return null;
  }

  // UTC keeps the label identical to Epic's published window on any server.
  const dateFormat = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <section
      id="free-games"
      aria-label={copy.a11y.section}
      className={cn("w-full py-12 sm:py-16", className)}
    >
      <HomeStage>
        <HomeLiveSectionHeading
          title={copy.title}
          attribution={copy.attribution}
        />
        <div className="mt-8 grid w-full grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {games.map((game) => {
            const isUpcoming = game.status === "upcoming";
            const dateLabel = (
              isUpcoming ? copy.freeFromTemplate : copy.freeUntilTemplate
            ).replace(
              "{date}",
              dateFormat.format(
                new Date(isUpcoming ? game.startsAt : game.endsAt),
              ),
            );
            return (
              <HomeFreeGameCard
                key={game.id}
                href={game.href}
                imageSrc={game.imageSrc}
                imageAlt={copy.cardImage.replace("{title}", game.title)}
                title={game.title}
                badge={isUpcoming ? copy.nextWeek : copy.freeNow}
                dateLabel={dateLabel}
                isUpcoming={isUpcoming}
                newTabHint={copy.a11y.opensInNewTab}
              />
            );
          })}
        </div>
      </HomeStage>
    </section>
  );
};
