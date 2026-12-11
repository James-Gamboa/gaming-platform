import { HomeStage } from "@/components/atoms/home/HomeStage";
import { HomeLiveGameCard } from "@/components/molecules/home/HomeLiveGameCard";
import { HomeLiveSectionHeading } from "@/components/molecules/home/HomeLiveSectionHeading";
import { buildSearchPath } from "@/lib/home-nav";
import type { TwitchTopGame } from "@/lib/live-sources/twitch-top-games";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lang/locales";

export type HomeLiveTwitchSectionProps = {
  locale: Locale;
  games: TwitchTopGame[];
  copy: {
    title: string;
    attribution: string;
    /** Contains `{count}`. */
    viewersTemplate: string;
    /** Contains `{name}`. */
    cardImage: string;
    a11y: { section: string };
  };
  className?: string;
};

export const HomeLiveTwitchSection = ({
  locale,
  games,
  copy,
  className,
}: HomeLiveTwitchSectionProps) => {
  if (games.length === 0) {
    return null;
  }

  const compact = new Intl.NumberFormat(locale, {
    notation: "compact",
    maximumFractionDigits: 1,
  });

  return (
    <section
      id="live-twitch"
      aria-label={copy.a11y.section}
      className={cn("w-full py-12 sm:py-16", className)}
    >
      <HomeStage>
        <HomeLiveSectionHeading
          title={copy.title}
          attribution={copy.attribution}
        />
        <div className="mt-8 grid w-full grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:mt-10 lg:grid-cols-6">
          {games.map((game) => (
            <HomeLiveGameCard
              key={game.id}
              href={buildSearchPath(locale, game.name)}
              imageSrc={game.boxArtUrl}
              imageAlt={copy.cardImage.replace("{name}", game.name)}
              name={game.name}
              viewersLabel={
                game.viewerCount
                  ? copy.viewersTemplate.replace(
                      "{count}",
                      compact.format(game.viewerCount),
                    )
                  : null
              }
            />
          ))}
        </div>
      </HomeStage>
    </section>
  );
};
