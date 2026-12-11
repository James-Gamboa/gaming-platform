"use client";

import Link from "next/link";

import { GameCoverImage } from "@/components/atoms/game/GameCoverImage";
import { useCallback, useRef, type PointerEvent } from "react";
import { ArrowUpRight, Star } from "lucide-react";

import { GameCardMetrics } from "@/components/molecules/game/GameCardMetrics";
import { MagneticNudge } from "@/components/motion/magnetic-nudge";
import { TiltHoverFrame } from "@/components/motion/tilt-hover-frame";
import { resolveGameCardMetadata } from "@/lib/game-card-metadata";
import type { Locale } from "@/lang/locales";
import { cn } from "@/lib/utils";
import type {
  NewReleaseCardLayout,
  NewReleaseGameCard,
  NewReleaseStatusChip,
} from "@/types/new-release-game";

export type HomeNewReleaseCardCopy = {
  ctaLabel: string;
  metacritic: string;
  playtimeMain: string;
  playtimeExtras: string;
  playtimeCompletionist: string;
  community: string;
  userRating: string;
  released: string;
  ratingsCountTemplate: string;
  statusChips: Record<NewReleaseStatusChip, string>;
  newBadge: string;
  trendingBadge: string;
  externalAria: string;
};

export type HomeNewReleaseCardProps = {
  game: NewReleaseGameCard;
  copy: HomeNewReleaseCardCopy;
  locale: Locale;
  className?: string;
};

const layoutHeights: Record<NewReleaseCardLayout, string> = {
  featured: "min-h-[19rem] sm:min-h-[21rem] lg:min-h-[inherit]",
  tall: "min-h-[15rem] sm:min-h-[16rem] lg:min-h-[inherit]",
  wide: "min-h-[15rem] sm:min-h-[16rem] lg:min-h-[inherit]",
  standard: "min-h-[15rem] sm:min-h-[16rem] lg:min-h-[inherit]",
};

const resolveStatusLabel = (
  game: NewReleaseGameCard,
  copy: HomeNewReleaseCardCopy,
): string => copy.statusChips[game.statusChip];

const resolveAccentBadge = (
  game: NewReleaseGameCard,
  copy: HomeNewReleaseCardCopy,
): string | null => {
  if (game.statusChip === "trending") {
    return copy.trendingBadge;
  }
  if (
    game.statusChip === "new" ||
    game.statusChip === "justReleased" ||
    game.statusChip === "availableToday"
  ) {
    return copy.newBadge;
  }
  return null;
};

export const HomeNewReleaseCard = ({
  game,
  copy,
  locale,
  className,
}: HomeNewReleaseCardProps) => {
  const shellRef = useRef<HTMLAnchorElement>(null);
  const isExternal = game.href.startsWith("http");
  const isFeatured = game.layout === "featured";
  const statusLabel = resolveStatusLabel(game, copy);
  const accentBadge = resolveAccentBadge(game, copy);
  const userRating = game.rating > 0 ? game.rating.toFixed(1) : "—";
  const metadata = resolveGameCardMetadata({
    metacritic: game.metacritic,
    playtime: game.playtimeHours,
    rating: game.rating,
    ratings_count: game.ratingsCount,
    added: undefined,
  });
  const metricsCopy = {
    metacritic: copy.metacritic,
    playtimeMain: copy.playtimeMain,
    playtimeExtras: copy.playtimeExtras,
    playtimeCompletionist: copy.playtimeCompletionist,
    community: copy.community,
  };

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLAnchorElement>) => {
      const node = shellRef.current;
      if (!node) {
        return;
      }
      const rect = node.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      node.style.setProperty("--nr-glow-x", `${x}%`);
      node.style.setProperty("--nr-glow-y", `${y}%`);
    },
    [],
  );

  const handlePointerLeave = useCallback(() => {
    const node = shellRef.current;
    if (!node) {
      return;
    }
    node.style.removeProperty("--nr-glow-x");
    node.style.removeProperty("--nr-glow-y");
  }, []);

  const linkClassName = cn(
    "group/nr-card relative isolate flex h-full w-[min(82vw,18.5rem)] shrink-0 snap-center flex-col overflow-hidden rounded-[1.25rem] border border-white/10 bg-[var(--color-surface-elevated)]/80 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-300 will-change-transform hover:border-[var(--color-brand-primary)]/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)] sm:w-auto lg:rounded-[1.35rem]",
    layoutHeights[game.layout],
    className,
  );

  const cardInner = (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[2] opacity-0 transition-opacity duration-500 group-hover/nr-card:opacity-100 group-focus-within/nr-card:opacity-100"
        style={{
          background:
            "radial-gradient(520px circle at var(--nr-glow-x, 50%) var(--nr-glow-y, 40%), color-mix(in srgb, var(--color-brand-primary) 22%, transparent), transparent 58%)",
        }}
      />

      <div className="absolute inset-0 overflow-hidden">
        <GameCoverImage
          src={game.coverSrc}
          alt={game.coverAlt}
          fill
          sizes={
            game.layout === "featured"
              ? "(max-width: 768px) 88vw, (max-width: 1200px) 58vw, 900px"
              : "(max-width: 768px) 78vw, (max-width: 1200px) 34vw, 480px"
          }
          className="transition-transform duration-700 ease-out group-hover/nr-card:scale-[1.05] group-focus-within/nr-card:scale-[1.03]"
        />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-palette-black)] via-[var(--color-palette-black)]/55 to-[var(--color-palette-black)]/10"
      />

      <div
        className={cn(
          "relative z-[3] flex min-h-[inherit] flex-1 flex-col justify-between",
          isFeatured ? "p-4 sm:p-5" : "p-3 sm:p-3.5",
        )}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[var(--color-surface-glass)]/80 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-primary)] backdrop-blur-md">
            <span
              className="size-1.5 shrink-0 rounded-full bg-[var(--color-brand-primary)] shadow-[0_0_10px_var(--color-brand-primary)]"
              aria-hidden
            />
            {statusLabel}
          </span>
          {accentBadge ? (
            <span className="rounded-full border border-[var(--color-brand-primary)]/35 bg-[var(--color-brand-primary)]/15 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-[var(--color-brand-highlight-end)]">
              {accentBadge}
            </span>
          ) : null}
          <GameCardMetrics
            metadata={metadata}
            locale={locale}
            copy={metricsCopy}
            userRatingLabel={copy.userRating}
            variant="badge"
          />
        </div>

        <div className={cn("mt-auto", isFeatured ? "space-y-3" : "space-y-2")}>
          {game.genres.length > 0 ? (
            <p className="flex flex-wrap gap-1">
              {(isFeatured ? game.genres : game.genres.slice(0, 2)).map(
                (genre) => (
                  <span
                    key={genre}
                    className="rounded-full border border-white/10 bg-black/35 px-2 py-0.5 text-[0.7rem] font-medium text-[var(--color-text-primary)]/90 backdrop-blur-sm"
                  >
                    {genre}
                  </span>
                ),
              )}
            </p>
          ) : null}

          <h3
            className={cn(
              "font-[family-name:var(--font-family-display)] font-bold leading-[1.05] tracking-[-0.02em] text-[var(--color-text-primary)]",
              isFeatured
                ? "text-2xl sm:text-3xl lg:text-[1.65rem] xl:text-3xl"
                : "text-base sm:text-lg lg:text-[0.95rem] lg:leading-snug xl:text-lg",
            )}
          >
            {game.title}
          </h3>

          <div
            className={cn(
              "rounded-2xl border border-white/10 bg-[var(--color-surface-glass)]/55 backdrop-blur-md",
              isFeatured ? "p-3" : "p-2.5",
            )}
          >
            <dl
              className={cn(
                "grid grid-cols-2 gap-x-2 gap-y-0.5 text-[var(--color-text-primary)]/85",
                isFeatured ? "text-xs sm:text-sm" : "text-[0.7rem] lg:text-xs",
              )}
            >
              <div>
                <dt className="text-[var(--color-text-muted)]">
                  {copy.userRating}
                </dt>
                <dd className="flex items-center gap-1 font-semibold tabular-nums">
                  <Star
                    className="size-3.5 text-[var(--color-brand-primary)]"
                    aria-hidden
                  />
                  {userRating}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--color-text-muted)]">
                  {copy.released}
                </dt>
                <dd className="font-medium">{game.releasedLabel}</dd>
              </div>
            </dl>

            <div
              className={cn(
                "flex items-center justify-between gap-2 border-t border-white/10",
                isFeatured ? "mt-3 pt-3" : "mt-2 pt-2",
              )}
            >
              <span className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <span className="absolute inset-y-0 left-0 w-0 rounded-full bg-gradient-to-r from-[var(--color-brand-highlight-start)] to-[var(--color-brand-highlight-end)] transition-[width] duration-500 group-hover/nr-card:w-full group-focus-within/nr-card:w-full" />
              </span>
              <MagneticNudge strength={8}>
                <span
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1 rounded-full bg-[image:var(--gradient-cta)] font-semibold text-[var(--color-text-inverse)] shadow-[0_8px_24px_color-mix(in_srgb,var(--color-brand-primary)_25%,transparent)]",
                    isFeatured
                      ? "px-3 py-1.5 text-xs"
                      : "px-2.5 py-1 text-[0.65rem]",
                  )}
                >
                  {copy.ctaLabel}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </span>
              </MagneticNudge>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  if (isExternal) {
    return (
      <TiltHoverFrame maxTilt={game.layout === "featured" ? 4 : 6}>
        <Link
          ref={shellRef}
          href={game.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${copy.externalAria}: ${game.title}`}
          className={linkClassName}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          {cardInner}
        </Link>
      </TiltHoverFrame>
    );
  }

  return (
    <TiltHoverFrame maxTilt={game.layout === "featured" ? 4 : 6}>
      <Link
        ref={shellRef}
        href={game.href}
        aria-label={game.title}
        className={linkClassName}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {cardInner}
      </Link>
    </TiltHoverFrame>
  );
};
