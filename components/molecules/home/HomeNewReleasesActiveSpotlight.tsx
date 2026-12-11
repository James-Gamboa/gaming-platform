"use client";

import Link from "next/link";

import { GameCoverImage } from "@/components/atoms/game/GameCoverImage";
import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowUpRight, Star } from "lucide-react";

import { GameCardMetrics } from "@/components/molecules/game/GameCardMetrics";
import { useMotionSettings } from "@/components/motion/motion-context";
import { resolveGameCardMetadata } from "@/lib/game-card-metadata";
import type { GameCardMetricsCopy } from "@/lib/game-card-metadata";
import { ensureGsapPlugins } from "@/lib/motion/register-gsap";
import type { Locale } from "@/lang/locales";
import { cn } from "@/lib/utils";
import type { NewReleaseGameCard } from "@/types/new-release-game";

export type HomeNewReleasesActiveSpotlightCopy = GameCardMetricsCopy & {
  eyebrow: string;
  userRating: string;
  released: string;
  ratingsCountTemplate: string;
  ctaLabel: string;
  externalAria: string;
  statusChips: Record<NewReleaseGameCard["statusChip"], string>;
};

export type HomeNewReleasesActiveSpotlightProps = {
  game: NewReleaseGameCard;
  locale: Locale;
  copy: HomeNewReleasesActiveSpotlightCopy;
  slideIndex: number;
  slideDirection: 1 | -1;
  /** When false, skips enter transition (off-screen carousel pages). */
  shouldAnimate?: boolean;
  variant?: "standalone" | "embedded";
  className?: string;
};

export const HomeNewReleasesActiveSpotlight = ({
  game,
  locale,
  copy,
  slideIndex,
  slideDirection,
  shouldAnimate = true,
  variant = "standalone",
  className,
}: HomeNewReleasesActiveSpotlightProps) => {
  const isEmbedded = variant === "embedded";
  const shellRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const { motionEnabled } = useMotionSettings();
  const isExternal = game.href.startsWith("http");
  const userRating = game.rating > 0 ? game.rating.toFixed(1) : "—";
  const statusLabel = copy.statusChips[game.statusChip];
  const metadata = resolveGameCardMetadata({
    metacritic: game.metacritic,
    playtime: game.playtimeHours,
    rating: game.rating,
    ratings_count: game.ratingsCount,
    added: undefined,
  });
  const metricsCopy: GameCardMetricsCopy = {
    metacritic: copy.metacritic,
    playtimeMain: copy.playtimeMain,
    playtimeExtras: copy.playtimeExtras,
    playtimeCompletionist: copy.playtimeCompletionist,
    community: copy.community,
  };

  useGSAP(
    () => {
      if (!shellRef.current || !mediaRef.current || !bodyRef.current) {
        return;
      }
      ensureGsapPlugins();

      const enterX = slideDirection * 28;
      const targets = [mediaRef.current, bodyRef.current];

      if (!motionEnabled || !shouldAnimate) {
        gsap.set(targets, { autoAlpha: 1, x: 0, filter: "blur(0px)" });
        gsap.set(shellRef.current, {
          boxShadow: "0 0 0 0 color-mix(in srgb, var(--color-brand-primary) 0%, transparent)",
        });
        return;
      }

      gsap.fromTo(
        shellRef.current,
        { boxShadow: "0 0 0 0 color-mix(in srgb, var(--color-brand-primary) 0%, transparent)" },
        {
          boxShadow: "0 0 32px 2px color-mix(in srgb, var(--color-brand-primary) 22%, transparent)",
          duration: 0.55,
          ease: "power2.out",
        },
      );

      gsap.fromTo(
        targets,
        {
          autoAlpha: 0,
          x: enterX,
          filter: "blur(8px)",
        },
        {
          autoAlpha: 1,
          x: 0,
          filter: "blur(0px)",
          duration: 0.52,
          stagger: 0.07,
          ease: "power3.out",
          overwrite: "auto",
        },
      );
    },
    {
      dependencies: [
        game.id,
        slideIndex,
        slideDirection,
        motionEnabled,
        shouldAnimate,
      ],
      scope: shellRef,
    },
  );

  useEffect(() => {
    if (!motionEnabled || !shouldAnimate || !shellRef.current) {
      return;
    }
    gsap.to(shellRef.current, {
      boxShadow: "0 0 0 0 color-mix(in srgb, var(--color-brand-primary) 0%, transparent)",
      duration: 0.85,
      delay: 0.35,
      ease: "power2.inOut",
    });
  }, [game.id, motionEnabled, slideIndex, shouldAnimate]);

  return (
    <article
      ref={shellRef}
      aria-labelledby={`nr-spotlight-title-${game.id}`}
      className={cn(
        "overflow-hidden rounded-[1.35rem] border border-white/12 bg-[var(--color-surface-glass)]/55 backdrop-blur-xl transition-[border-color] duration-300",
        isEmbedded
          ? "flex h-full min-h-[inherit] flex-col shadow-[0_16px_40px_rgba(0,0,0,0.28)]"
          : "shadow-[0_24px_60px_rgba(0,0,0,0.35)]",
        className,
      )}
    >
      <div
        ref={mediaRef}
        className={cn(
          "relative w-full overflow-hidden",
          isEmbedded ? "min-h-[9.5rem] flex-[0.46]" : "aspect-[16/11]",
        )}
      >
        <GameCoverImage
          src={game.coverSrc}
          alt={game.coverAlt}
          fill
          sizes={
            isEmbedded
              ? "(min-width: 1024px) 50vw, 360px"
              : "(max-width: 1023px) 45vw, 480px"
          }
          priority={slideIndex === 0}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-background-surface)] via-[var(--color-background-surface)]/25 to-transparent"
        />
        <span className="absolute top-3 left-3 rounded-full border border-[var(--color-brand-primary)]/35 bg-[var(--color-brand-primary)]/15 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-[var(--color-brand-primary)] backdrop-blur-sm">
          {copy.eyebrow}
        </span>
      </div>

      <div
        ref={bodyRef}
        className={cn(
          "flex flex-1 flex-col",
          isEmbedded ? "gap-3 p-3 sm:p-4" : "gap-4 p-4 sm:p-5",
        )}
      >
        <div className="space-y-2">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
            {statusLabel}
          </p>
          <h3
            id={`nr-spotlight-title-${game.id}`}
            className={cn(
              "font-[family-name:var(--font-family-display)] font-bold leading-tight text-[var(--color-text-primary)]",
              isEmbedded ? "text-lg sm:text-xl" : "text-xl sm:text-2xl",
            )}
          >
            {game.title}
          </h3>
          {game.genres.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5" aria-label="Genres">
              {game.genres.slice(0, 4).map((genre) => (
                <li
                  key={genre}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[0.7rem] font-medium text-[var(--color-text-primary)]/90"
                >
                  {genre}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div
          className={cn(
            "grid gap-2",
            metadata.kind === "playtime" ? "grid-cols-1" : "grid-cols-2",
            isEmbedded ? "mt-auto" : "gap-3",
          )}
        >
          <div
            className={cn(
              "rounded-xl border border-white/8 bg-white/[0.03]",
              metadata.kind === "playtime" ? "col-span-1" : "",
              isEmbedded ? "p-2.5" : "p-3",
            )}
          >
            <GameCardMetrics
              metadata={metadata}
              locale={locale}
              copy={metricsCopy}
              userRatingLabel={copy.userRating}
              variant="spotlight"
            />
          </div>
          {metadata.kind !== "playtime" ? (
            <div
              className={cn(
                "rounded-xl border border-white/8 bg-white/[0.03]",
                isEmbedded ? "p-2.5" : "p-3",
              )}
            >
              <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                {copy.userRating}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-lg font-bold tabular-nums text-[var(--color-text-primary)]">
                <Star
                  className="size-4 fill-[var(--color-brand-primary)] text-[var(--color-brand-primary)]"
                  aria-hidden
                />
                {userRating}
              </p>
            </div>
          ) : null}
          <div
            className={cn(
              "rounded-xl border border-white/8 bg-white/[0.03]",
              metadata.kind === "playtime" ? "col-span-1" : "col-span-2",
              isEmbedded ? "p-2.5" : "p-3",
            )}
          >
            <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
              {copy.released}
            </p>
            <p className="mt-1 font-medium text-[var(--color-text-primary)]">
              {game.releasedLabel}
            </p>
          </div>
        </div>

        <Link
          href={game.href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          aria-label={`${copy.ctaLabel}: ${game.title}. ${copy.externalAria}`}
          className={cn(
            "inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--color-brand-primary)]/40 bg-[var(--color-brand-primary)]/12 font-semibold text-[var(--color-text-primary)] transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-brand-primary)]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]",
            isEmbedded ? "px-3 py-2.5 text-xs sm:text-sm" : "px-4 py-3 text-sm",
          )}
        >
          {copy.ctaLabel}
          <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
};
