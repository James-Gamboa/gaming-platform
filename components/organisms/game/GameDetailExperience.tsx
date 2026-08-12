"use client";

import Image from "next/image";
import Link from "next/link";

import { GameCoverImage } from "@/components/atoms/game/GameCoverImage";
import { useCallback, useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { buildGamePath } from "@/lib/game-paths";
import { readRecentlyViewed } from "@/lib/game-client-storage";
import type { GameDetailExperienceProps } from "@/lib/game-detail-props";
import { formatCompactNumber } from "@/lib/game-format";
import type { GameOverviewSectionLang } from "@/lib/game-text";
import { getYoutubeVideoId } from "@/lib/game-trailer";
import {
  pickGameCoverArt,
  upgradeRawgImageUrl,
} from "@/lib/rawg/rawg-image-url";
import { cn } from "@/lib/utils";
import type { RawgGameResult } from "@/types/rawg";

const pickCover = (game: RawgGameResult, fallback: string | null): string =>
  pickGameCoverArt(game, "card") ?? fallback ?? "/icon.svg";

export const GameDetailExperience = ({
  locale,
  game,
  bundle,
  heroBackground,
  overviewSections,
  overviewMachineTranslated,
  relatedNews,
  copy,
  className,
}: GameDetailExperienceProps & { className?: string }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [recent, setRecent] = useState<ReturnType<typeof readRecentlyViewed>>(
    [],
  );

  useEffect(() => {
    setRecent(readRecentlyViewed().filter((g) => g.id !== game.id));
  }, [game.id]);

  const screenshots = useMemo(() => {
    const fromApi = bundle.screenshots.map((s) => s.image);
    const raw =
      fromApi.length > 0
        ? fromApi
        : (game.short_screenshots ?? []).map((s) => s.image).filter(Boolean);
    return raw.map((url) => upgradeRawgImageUrl(url, "cardLarge") ?? url);
  }, [bundle.screenshots, game.short_screenshots]);

  const handleOpenLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const hasOverviewContent = overviewSections.some(
    (section) => section.paragraphs.length > 0,
  );
  const isBilingualOverview =
    overviewSections.length > 1 &&
    overviewSections.some((s) => s.lang === "en") &&
    overviewSections.some((s) => s.lang === "es");

  const sectionHeading = (lang: GameOverviewSectionLang): string => {
    if (lang === "en") {
      return copy.sections.overviewHeadingEn;
    }
    if (lang === "es") {
      return copy.sections.overviewHeadingEs;
    }
    return copy.sections.overviewHeadingNeutral;
  };

  const overviewNonEmptyCount = overviewSections.filter(
    (s) => s.paragraphs.length > 0,
  ).length;

  return (
    <section className={cn("min-w-0 w-full max-w-full", className)}>
      <Tabs
        defaultValue="overview"
        className="flex w-full min-w-0 flex-col gap-6"
      >
        <TabsList
          variant="line"
          className="h-auto w-full min-w-0 flex-wrap justify-start gap-1 border-b border-[var(--color-border)]/30 bg-transparent pb-2"
        >
          {(
            [
              ["overview", copy.tabs.overview],
              ["screenshots", copy.tabs.screenshots],
              ["trailers", copy.tabs.trailers],
              ["dlc", copy.tabs.dlc],
              ["achievements", copy.tabs.achievements],
              ["reviews", copy.tabs.reviews],
              ["similar", copy.tabs.similar],
              ["news", copy.tabs.news],
            ] as const
          ).map(([id, label]) => (
            <TabsTrigger
              key={id}
              value={id}
              id={`game-tab-trigger-${id}`}
              data-game-tab={id}
              className="rounded-none px-3 py-2 text-sm text-[var(--color-text-primary)]/90 hover:text-[var(--color-text-primary)] data-active:border-[var(--color-brand-primary)] data-active:text-[var(--color-brand-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
            >
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent
          value="overview"
          className="w-full min-w-0 flex-none outline-none"
          role="tabpanel"
          id="game-tab-overview"
          aria-labelledby="game-tab-trigger-overview"
        >
          {hasOverviewContent ? (
            <article
              className="w-full max-w-none rounded-2xl border border-[var(--color-border)]/50 bg-[var(--color-palette-warm-900)] p-6 shadow-[var(--shadow-card)] sm:p-8"
              aria-labelledby="game-overview-title"
            >
              <h2
                id="game-overview-title"
                className="mb-3 text-lg font-bold tracking-tight text-[var(--color-text-primary)] sm:text-xl"
              >
                {copy.tabs.overview}
              </h2>
              {isBilingualOverview ? (
                <p className="mb-6 max-w-none border-l-4 border-[var(--color-brand-primary)] pl-4 text-sm leading-relaxed text-[var(--color-text-primary)]">
                  {copy.sections.overviewLanguagesHint}
                </p>
              ) : null}
              {overviewMachineTranslated ? (
                <p
                  className="mb-6 max-w-none border-l-4 border-[var(--color-palette-orange-420)] pl-4 text-sm leading-relaxed text-[var(--color-text-primary)]/90"
                  role="status"
                >
                  {copy.sections.overviewMachineTranslatedHint}
                </p>
              ) : null}

              <div className="flex w-full min-w-0 flex-col gap-10">
                {overviewSections.map((section, sectionIndex) => {
                  if (section.paragraphs.length === 0) {
                    return null;
                  }
                  const showSubheading =
                    overviewNonEmptyCount > 1 || section.lang !== "neutral";
                  const headingId = `overview-${section.lang}-${sectionIndex}-heading`;

                  return (
                    <section
                      key={`${section.lang}-${sectionIndex}`}
                      lang={
                        section.lang === "neutral"
                          ? undefined
                          : section.lang === "es"
                            ? "es"
                            : "en"
                      }
                      aria-labelledby={showSubheading ? headingId : undefined}
                      className="min-w-0 w-full max-w-none"
                    >
                      {showSubheading ? (
                        <h3
                          id={headingId}
                          className="mb-4 border-b border-[var(--color-border)]/40 pb-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-primary)]"
                        >
                          {sectionHeading(section.lang)}
                        </h3>
                      ) : null}
                      <div className="flex min-w-0 w-full flex-col gap-5">
                        {section.paragraphs.map((paragraph, pIndex) => (
                          <p
                            key={`${sectionIndex}-${pIndex}-${paragraph.slice(0, 40)}`}
                            className="w-full max-w-none text-pretty text-base leading-[1.9] text-[var(--color-text-primary)] [overflow-wrap:anywhere]"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            </article>
          ) : (
            <p className="text-sm text-[var(--color-text-muted)]">—</p>
          )}
        </TabsContent>

        <TabsContent
          value="screenshots"
          id="screenshots"
          className="w-full min-w-0 flex-none outline-none"
        >
          {screenshots.length === 0 ? (
            <p className="text-sm text-[var(--color-text-muted)]">
              {copy.sections.noScreenshots}
            </p>
          ) : (
            <ul
              aria-label={copy.a11y.gallery}
              className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
            >
              {screenshots.map((src, index) => (
                <li key={src} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => handleOpenLightbox(index)}
                    className="group relative block w-full cursor-pointer overflow-hidden rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
                  >
                    <GameCoverImage
                      src={src}
                      alt={`${game.name} screenshot ${index + 1}`}
                      width={1280}
                      height={720}
                      className="h-auto w-full transition duration-500 group-hover:scale-[1.02]"
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </TabsContent>

        <TabsContent value="trailers" id="trailers" className="space-y-4">
          <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
            {copy.sections.trailerNote}
          </p>
          {bundle.movies.length === 0 ? (
            <p className="text-sm text-[var(--color-text-muted)]">
              {copy.sections.noTrailers}
            </p>
          ) : (
            <Carousel className="w-full" aria-label={copy.a11y.trailerCarousel}>
              <CarouselContent>
                {bundle.movies.map((movie) => {
                  const youtubeId = getYoutubeVideoId(movie);
                  return (
                    <CarouselItem
                      key={movie.id}
                      className="basis-full sm:basis-1/2 lg:basis-2/3"
                    >
                      <section className="overflow-hidden rounded-2xl border border-[var(--color-border)]/35 bg-black/50">
                        {youtubeId ? (
                          <iframe
                            title={movie.name}
                            src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            className="aspect-video w-full bg-black"
                          />
                        ) : (
                          <video
                            controls
                            preload="metadata"
                            poster={movie.preview}
                            className="aspect-video w-full bg-black"
                          >
                            <source src={movie.data.max} />
                            <source src={movie.data["480"]} />
                          </video>
                        )}
                        <p className="p-3 text-sm font-medium text-[var(--color-text-primary)]">
                          {movie.name}
                        </p>
                      </section>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          )}
        </TabsContent>

        <TabsContent value="dlc">
          {bundle.additions.length === 0 ? (
            <p className="text-sm text-[var(--color-text-muted)]">
              {copy.sections.noDlc}
            </p>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {bundle.additions.map((item) => (
                <li key={item.id}>
                  <Link
                    href={buildGamePath(locale, item.slug)}
                    className="group flex gap-3 rounded-xl border border-[var(--color-border)]/35 bg-[var(--color-surface-elevated)]/50 p-3 transition hover:border-[var(--color-brand-primary)]/40"
                  >
                    <section className="relative h-20 w-32 shrink-0 overflow-hidden rounded-lg">
                      <GameCoverImage
                        src={pickCover(item, heroBackground)}
                        alt={item.name}
                        fill
                        sizes="256px"
                      />
                    </section>
                    <section>
                      <p className="font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-text-accent)]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {item.released ?? "—"}
                      </p>
                    </section>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </TabsContent>

        <TabsContent value="achievements">
          {bundle.achievements.length === 0 ? (
            <p className="text-sm text-[var(--color-text-muted)]">
              {copy.sections.noAchievements}
            </p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {bundle.achievements.slice(0, 24).map((ach) => (
                <li
                  key={ach.id}
                  className="flex items-center gap-3 rounded-xl border border-[var(--color-border)]/30 bg-[var(--color-surface-elevated)]/40 p-3"
                >
                  {ach.image ? (
                    <Image
                      src={ach.image}
                      alt=""
                      width={48}
                      height={48}
                      className="rounded-lg"
                    />
                  ) : null}
                  <section className="min-w-0 flex-1">
                    <p className="truncate font-medium text-[var(--color-text-primary)]">
                      {ach.name}
                    </p>
                    <p className="line-clamp-2 text-xs text-[var(--color-text-muted)]">
                      {ach.description}
                    </p>
                    <p className="text-xs text-[var(--color-text-accent)]">
                      {ach.percent}%
                    </p>
                  </section>
                </li>
              ))}
            </ul>
          )}
        </TabsContent>

        <TabsContent value="reviews" className="space-y-6">
          <section className="rounded-2xl border border-[var(--color-border)]/30 bg-[var(--color-surface-elevated)]/45 p-5">
            <h3 className="mb-2 font-semibold text-[var(--color-text-primary)]">
              {copy.sections.communityReviews}
            </h3>
            <p className="text-sm text-[var(--color-text-muted)]">
              {copy.sections.basedOnRatings} ·{" "}
              {formatCompactNumber(game.ratings_count, locale)}
            </p>
          </section>
          {(game.metacritic_platforms ?? []).length > 0 ? (
            <ul className="grid gap-3 sm:grid-cols-2">
              {game.metacritic_platforms.map((entry) => (
                <li
                  key={entry.platform.id}
                  className="flex items-center justify-between rounded-xl border border-[var(--color-border)]/30 px-4 py-3"
                >
                  <span className="text-sm text-[var(--color-text-primary)]">
                    {entry.platform.name}
                  </span>
                  <span className="text-lg font-bold text-[var(--color-brand-primary)]">
                    {entry.metascore}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
        </TabsContent>

        <TabsContent value="similar">
          {bundle.similar.length === 0 ? (
            <p className="text-sm text-[var(--color-text-muted)]">
              {copy.sections.noSimilar}
            </p>
          ) : (
            <SimilarRail
              locale={locale}
              games={bundle.similar}
              heroBackground={heroBackground}
              title={copy.sections.playersAlsoLiked}
              viewLabel={copy.sections.viewGame}
              a11yLabel={copy.a11y.similarCarousel}
            />
          )}
        </TabsContent>

        <TabsContent value="news">
          {relatedNews.length === 0 ? (
            <p className="text-sm text-[var(--color-text-muted)]">
              {copy.sections.noNews}
            </p>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {relatedNews.map((article) => (
                <li
                  key={article.id}
                  className="rounded-xl border border-[var(--color-border)]/30 bg-[var(--color-surface-elevated)]/40 p-4"
                >
                  <h3 className="font-semibold text-[var(--color-text-primary)]">
                    {article.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm text-[var(--color-text-primary)]/80">
                    {article.excerpt}
                  </p>
                  <a
                    href={article.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-sm font-medium text-[var(--color-text-accent)] underline-offset-4 hover:underline"
                  >
                    {copy.sections.readArticle}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </TabsContent>
      </Tabs>

      {recent.length > 0 ? (
        <section className="mt-14 border-t border-[var(--color-border)]/25 pt-10">
          <h2 className="mb-4 text-xl font-bold text-[var(--color-text-primary)]">
            {copy.sections.recentlyViewed}
          </h2>
          <SimilarRail
            locale={locale}
            games={recent.map((g) => ({
              id: g.id,
              slug: g.slug,
              name: g.name,
              background_image: g.cover,
              released: null,
              rating: 0,
              ratings_count: 0,
              short_screenshots: [],
            }))}
            heroBackground={heroBackground}
            title=""
            viewLabel={copy.sections.viewGame}
            a11yLabel={copy.sections.recentlyViewed}
          />
        </section>
      ) : null}

      <Dialog
        open={lightboxIndex !== null}
        onOpenChange={(open) => {
          if (!open) {
            handleCloseLightbox();
          }
        }}
      >
        <DialogContent className="max-w-5xl border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)] p-2 sm:p-4">
          <DialogTitle className="sr-only">
            {copy.sections.openGallery}
          </DialogTitle>
          {lightboxIndex !== null && screenshots[lightboxIndex] ? (
            <section className="relative">
              <GameCoverImage
                src={screenshots[lightboxIndex]}
                alt={`${game.name} fullscreen`}
                width={1920}
                height={1080}
                className="h-auto max-h-[80vh] w-full rounded-lg object-contain"
                quality={92}
              />
              <button
                type="button"
                onClick={handleCloseLightbox}
                aria-label={copy.a11y.closeLightbox}
                className="absolute right-2 top-2 rounded-full bg-black/60 p-2 text-white"
              >
                <X className="size-5" aria-hidden />
              </button>
            </section>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
};

type SimilarRailProps = {
  locale: GameDetailExperienceProps["locale"];
  games: RawgGameResult[];
  heroBackground: string | null;
  title: string;
  viewLabel: string;
  a11yLabel: string;
};

const SimilarRail = ({
  locale,
  games,
  heroBackground,
  title,
  viewLabel,
  a11yLabel,
}: SimilarRailProps) => (
  <section>
    {title ? (
      <h3 className="mb-4 text-lg font-semibold text-[var(--color-text-primary)]">
        {title}
      </h3>
    ) : null}
    <Carousel aria-label={a11yLabel}>
      <CarouselContent className="-ml-3">
        {games.map((item) => (
          <CarouselItem
            key={item.id}
            className="basis-[78%] pl-3 sm:basis-[45%] lg:basis-[32%]"
          >
            <Link
              href={buildGamePath(locale, item.slug)}
              className="group block overflow-hidden rounded-2xl border border-[var(--color-border)]/35 bg-[var(--color-surface-elevated)]/50 transition hover:-translate-y-0.5 hover:border-[var(--color-brand-primary)]/45"
            >
              <section className="relative aspect-[16/10] overflow-hidden">
                <GameCoverImage
                  src={pickCover(item, heroBackground)}
                  alt={item.name}
                  fill
                  className="transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 78vw, (max-width: 1200px) 40vw, 480px"
                />
                <section className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <section className="absolute inset-x-0 bottom-0 p-3">
                  <p className="font-semibold text-white">{item.name}</p>
                  {item.rating > 0 ? (
                    <p className="text-xs text-white/80">
                      ★ {item.rating.toFixed(1)}
                    </p>
                  ) : null}
                </section>
              </section>
              <p className="p-3 text-sm font-medium text-[var(--color-text-accent)]">
                {viewLabel}
              </p>
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-0" />
      <CarouselNext className="right-0" />
    </Carousel>
  </section>
);
