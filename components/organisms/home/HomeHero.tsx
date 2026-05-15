import Image from "next/image";
import Link from "next/link";

import { HomeStage } from "@/components/atoms/home/HomeStage";
import { BRAND_MEDIA } from "@/constants/brand-media";
import { buildGamePath } from "@/lib/game-paths";
import { buildExplorePath, buildNewsPath } from "@/lib/home-nav";
import {
  catalogListingExclusions,
  trendingEligibleReleaseDates,
} from "@/lib/rawg/catalog-query-helpers";
import { fetchRawgGames } from "@/lib/rawg/rawg-fetch";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lang/locales";

export type HomeHeroProps = {
  locale: Locale;
  copy: {
    kicker: string;
    title: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    a11y: {
      ctaPrimary: string;
      ctaSecondary: string;
      heroBackdrop: string;
      livePicks: string;
    };
  };
  className?: string;
};

const pickCover = (game: {
  background_image: string | null;
  short_screenshots?: { image: string }[];
}) => {
  if (game.background_image) {
    return game.background_image;
  }
  return game.short_screenshots?.[0]?.image ?? null;
};

export const HomeHero = async ({ locale, copy, className }: HomeHeroProps) => {
  const payload = await fetchRawgGames({
    pageSize: 12,
    ordering: "-added",
    dates: trendingEligibleReleaseDates(),
    ...catalogListingExclusions(),
  });
  const tiles = (payload?.results ?? [])
    .map((game) => {
      const src = pickCover(game);
      if (!src) {
        return null;
      }
      const slug = game.slug || String(game.id);
      return { id: game.id, title: game.name, src, slug };
    })
    .filter(
      (x): x is { id: number; title: string; src: string; slug: string } =>
        x !== null,
    )
    .slice(0, 6);

  return (
    <section
      aria-labelledby="home-hero-title"
      className={cn(
        "relative w-full overflow-x-clip border-b border-[var(--color-border)]/30 pb-14 pt-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src={BRAND_MEDIA.heroBackdrop}
          alt=""
          fill
          priority
          className="object-cover object-center opacity-40"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[var(--color-background-surface)] via-[var(--color-background-surface)]/92 to-[var(--color-background-surface)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[var(--color-background-surface)] via-transparent to-[var(--color-background-surface)]/80"
          aria-hidden
        />
      </div>

      <HomeStage>
        <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-12 xl:gap-16">
          <div className="relative z-10 max-w-2xl space-y-5 lg:space-y-6">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[var(--color-text-accent)] sm:text-base">
              {copy.kicker}
            </p>
            <h1
              id="home-hero-title"
              className="font-[family-name:var(--font-family-sans)] text-[2rem] font-bold leading-[1.15] text-[var(--color-text-primary)] sm:text-[2.35rem] lg:text-[2.75rem]"
            >
              {copy.title}
            </h1>
            <p className="text-base font-medium leading-relaxed text-[var(--color-text-primary)]/90 sm:text-lg">
              {copy.description}
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href={buildNewsPath(locale)}
                aria-label={copy.a11y.ctaPrimary}
                className="inline-flex min-h-12 min-w-[180px] items-center justify-center rounded-full bg-[var(--gradient-cta)] px-7 text-sm font-semibold text-[var(--color-text-primary)] shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-text-primary)] sm:text-base"
              >
                {copy.ctaPrimary}
              </Link>
              <Link
                href={buildExplorePath(locale, "trends")}
                aria-label={copy.a11y.ctaSecondary}
                className="inline-flex min-h-12 min-w-[180px] items-center justify-center rounded-full border border-[var(--color-border)]/60 bg-[var(--color-surface-glass)]/80 px-7 text-sm font-semibold text-[var(--color-text-primary)] backdrop-blur-sm transition-colors hover:border-[var(--color-brand-primary)]/50 hover:text-[var(--color-text-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)] sm:text-base"
              >
                {copy.ctaSecondary}
              </Link>
            </div>
          </div>

          <div className="relative z-10 w-full">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              {copy.a11y.livePicks}
            </p>
            <div
              aria-label={copy.a11y.heroBackdrop}
              className="relative overflow-hidden rounded-[24px] border border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)]/60 p-3 shadow-[var(--shadow-card)] backdrop-blur-md sm:p-4"
            >
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {tiles.length > 0 ? (
                  tiles.map((game) => (
                    <Link
                      key={game.id}
                      href={buildGamePath(locale, game.slug)}
                      className="group relative aspect-[3/4] overflow-hidden rounded-xl ring-1 ring-white/10 transition-transform duration-300 hover:z-10 hover:-translate-y-1 hover:ring-[var(--color-brand-primary)]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
                    >
                      <Image
                        src={game.src}
                        alt={game.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 28vw, 140px"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90"
                        aria-hidden
                      />
                      <p className="absolute inset-x-0 bottom-0 line-clamp-2 p-2 text-[10px] font-semibold leading-tight text-white sm:text-xs">
                        {game.title}
                      </p>
                    </Link>
                  ))
                ) : (
                  <Link
                    href={buildNewsPath(locale)}
                    className="relative col-span-3 aspect-[21/9] overflow-hidden rounded-xl ring-1 ring-white/10"
                    aria-label={copy.a11y.ctaPrimary}
                  >
                    <Image
                      src={BRAND_MEDIA.heroCardAccent}
                      alt={copy.a11y.heroBackdrop}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 420px"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/20"
                      aria-hidden
                    />
                    <p className="absolute bottom-4 left-4 max-w-sm text-sm font-semibold text-white">
                      {copy.ctaPrimary}
                    </p>
                  </Link>
                )}
              </div>
              <div
                className="pointer-events-none absolute -right-8 -top-8 hidden h-24 w-24 rounded-full bg-[var(--color-brand-primary)]/25 blur-2xl sm:block"
                aria-hidden
              />
            </div>
          </div>
        </div>
      </HomeStage>
    </section>
  );
};
