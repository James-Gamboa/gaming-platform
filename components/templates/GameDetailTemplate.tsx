import { JamesplayMark } from "@/components/atoms/svg/JamesplayMark";
import { HomeStage } from "@/components/atoms/home/HomeStage";
import { GameMetricsPanel } from "@/components/molecules/game/GameMetricsPanel";
import { HomeFooter } from "@/components/organisms/home/HomeFooter";
import { HomeHeader } from "@/components/organisms/home/HomeHeader";
import { GameDetailExperience } from "@/components/organisms/game/GameDetailExperience";
import { GameDetailHero } from "@/components/organisms/game/GameDetailHero";
import { PlaytimeBeatPanel } from "@/components/organisms/game/PlaytimeBeatPanel";
import { GameQuickFacts } from "@/components/organisms/game/GameQuickFacts";
import type { getMessages } from "@/lang/getMessages";
import type { GameDetailPageData } from "@/lib/game-detail-build";

export type GameDetailTemplateProps = {
  locale: GameDetailPageData["locale"];
  data: GameDetailPageData;
  messages: Awaited<ReturnType<typeof getMessages>>;
};

export const GameDetailTemplate = ({
  locale,
  data,
  messages,
}: GameDetailTemplateProps) => {
  const brandMark = <JamesplayMark />;
  const primaryTrailer = data.bundle.movies[0] ?? null;

  return (
    <section className="min-h-screen w-full overflow-x-clip bg-[var(--color-background-surface)] text-[var(--color-text-primary)]">
      <HomeHeader locale={locale} messages={messages} brandMark={brandMark} />
      <main>
        <GameDetailHero
          locale={data.locale}
          game={data.game}
          heroBackground={data.heroBackground}
          genreNames={data.genreNames}
          platformNames={data.platformNames}
          releasedLabel={data.releasedLabel}
          releaseYear={data.releaseYear}
          primaryTrailer={primaryTrailer}
          steamPlayers={data.steamCurrentPlayers ?? null}
          copy={data.copy}
        />

        <HomeStage className="space-y-8 pb-6 pt-10">
          <GameMetricsPanel
            game={data.game}
            locale={data.locale}
            copy={data.copy.metrics}
            achievementsLabel={data.copy.facts.achievements}
            labelCopy={{
              positive: data.copy.metrics.positive,
              mixed: data.copy.metrics.mixed,
              low: data.copy.metrics.low,
            }}
          />

          <PlaytimeBeatPanel
            locale={data.locale}
            estimates={data.playtimeEstimates}
            copy={data.copy.playtimeBeat}
          />

          <section className="grid w-full gap-8 lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,23rem)_minmax(0,1fr)] lg:items-start">
            <GameQuickFacts
              game={data.game}
              releasedLabel={data.releasedLabel}
              playtimeLabel={data.playtimeLabel}
              developerNames={data.developerNames}
              publisherNames={data.publisherNames}
              tagNames={data.tagNames}
              modeLabels={data.modeLabels}
              copy={data.copy}
              className="min-w-0 lg:sticky lg:top-24"
            />
            <GameDetailExperience
              className="min-w-0"
              locale={data.locale}
              game={data.game}
              bundle={data.bundle}
              heroBackground={data.heroBackground}
              overviewText={data.overviewText}
              overviewSections={data.overviewSections}
              overviewMachineTranslated={data.overviewMachineTranslated}
              platformNames={data.platformNames}
              genreNames={data.genreNames}
              tagNames={data.tagNames}
              developerNames={data.developerNames}
              publisherNames={data.publisherNames}
              releasedLabel={data.releasedLabel}
              playtimeLabel={data.playtimeLabel}
              relatedNews={data.relatedNews}
              copy={data.copy}
            />
          </section>
        </HomeStage>
      </main>
      <HomeFooter
        locale={locale}
        brandName={messages.common.appName}
        brandMark={brandMark}
        copy={{
          linksColumnTitle: messages.home.footer.linksColumnTitle,
          siteSummary: messages.home.footer.siteSummary,
          sourcesColumnTitle: messages.home.footer.sourcesColumnTitle,
          sourcesBody: messages.home.footer.sourcesBody,
          links: messages.home.footer.links,
          copyright: messages.home.footer.copyright,
          motion: messages.common.motion,
          a11y: messages.home.footer.a11y,
        }}
      />
    </section>
  );
};
