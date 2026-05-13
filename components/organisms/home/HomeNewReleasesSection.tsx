import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { HomeStage } from "@/components/atoms/home/HomeStage";
import {
  HomeNewReleasesFilterBar,
  type HomeNewReleasesFilterBarCopy,
  type HomeNewReleasesGenreOption,
} from "@/components/molecules/home/HomeNewReleasesFilterBar";
import { cn } from "@/lib/utils";
import type { DiscoverGameCard } from "@/types/discover-game";
import type { Locale } from "@/lang/locales";
import type { NewReleasesFilterValue } from "@/lib/rawg/new-releases-filters";

export type HomeNewReleasesSectionCopy = {
  title: string;
  subtitle: string;
  ctaLabel: string;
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
  games: DiscoverGameCard[];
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
  return (
    <section
      id="new-releases"
      aria-label={copy.a11y.section}
      className={cn(
        "w-full border-y border-[var(--color-border)]/20 bg-[var(--color-background-surface)] py-16 sm:py-20 lg:py-24",
        className,
      )}
    >
      <HomeStage>
        <div className="mb-8 flex w-full flex-col gap-6 lg:mb-10">
          <div className="max-w-[51.625rem] space-y-2">
            <h2 className="font-[family-name:var(--font-family-alt)] text-[1.75rem] font-bold leading-tight text-[var(--color-text-primary)] sm:text-[1.9375rem]">
              {copy.title}
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-text-primary)]/90">
              {copy.subtitle}
            </p>
          </div>
          <Suspense fallback={null}>
            <HomeNewReleasesFilterBar
              locale={locale}
              genres={genres}
              copy={copy.filters}
              currentFilter={currentFilter}
              currentGenreId={currentGenreId}
            />
          </Suspense>
        </div>

        <ul
          aria-label={copy.a11y.list}
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-6"
        >
          {games.map((game) => {
            const isExternal = game.href.startsWith("http");
            const cardInner = (
              <>
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={game.coverSrc}
                    alt={game.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
                    aria-hidden
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1 p-5">
                  <h3 className="line-clamp-2 text-lg font-semibold leading-snug text-[var(--color-text-primary)]">
                    {game.title}
                  </h3>
                  <p className="line-clamp-2 text-sm leading-relaxed text-[var(--color-text-primary)]/80">
                    {game.subtitle}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-accent)] underline-offset-4 group-hover:underline">
                    {copy.ctaLabel}
                  </span>
                </div>
              </>
            );

            return (
              <li key={game.id} className="h-full">
                {isExternal ? (
                  <Link
                    href={game.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${copy.a11y.external}: ${game.title}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)]/90 shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
                  >
                    {cardInner}
                  </Link>
                ) : (
                  <Link
                    href={game.href}
                    aria-label={game.title}
                    className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)]/90 shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
                  >
                    {cardInner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </HomeStage>
    </section>
  );
};
