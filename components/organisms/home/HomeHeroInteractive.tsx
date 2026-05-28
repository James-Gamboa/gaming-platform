"use client";

import Image from "next/image";
import Link from "next/link";

import { GameCoverImage } from "@/components/atoms/game/GameCoverImage";
import { useRef } from "react";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { HomeStage } from "@/components/atoms/home/HomeStage";
import { MagneticNudge } from "@/components/motion/magnetic-nudge";
import { useMotionSettings } from "@/components/motion/motion-context";
import { BRAND_MEDIA } from "@/constants/brand-media";
import { buildGamePath } from "@/lib/game-paths";
import { buildExplorePath, buildNewsPath } from "@/lib/home-nav";
import { ensureGsapPlugins } from "@/lib/motion/register-gsap";
import type { Locale } from "@/lang/locales";
import { cn } from "@/lib/utils";

export type HomeHeroInteractiveCopy = {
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

export type HomeHeroTile = {
  id: number;
  title: string;
  src: string;
  slug: string;
};

type HomeHeroInteractiveProps = {
  locale: Locale;
  copy: HomeHeroInteractiveCopy;
  tiles: HomeHeroTile[];
  className?: string;
};

export const HomeHeroInteractive = ({
  locale,
  copy,
  tiles,
  className,
}: HomeHeroInteractiveProps) => {
  const shellRef = useRef<HTMLElement | null>(null);
  const backdropParallaxRef = useRef<HTMLDivElement>(null);
  const copyRailRef = useRef<HTMLDivElement>(null);
  const mosaicRef = useRef<HTMLDivElement>(null);
  const { motionEnabled } = useMotionSettings();

  useGSAP(
    () => {
      if (!motionEnabled || !shellRef.current) {
        return;
      }

      ensureGsapPlugins();

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const compact = window.matchMedia("(max-width: 640px)").matches;
        const enableParallax = window.matchMedia("(min-width: 768px)").matches;

        if (enableParallax && backdropParallaxRef.current && shellRef.current) {
          gsap.fromTo(
            backdropParallaxRef.current,
            { yPercent: -3 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: shellRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        const selectors = [
          "[data-motion-hero-copy='kicker']",
          "[data-motion-hero-copy='title']",
          "[data-motion-hero-copy='description']",
          "[data-motion-hero-copy='ctas']",
        ];

        const rail = copyRailRef.current;
        const nodes = rail
          ? selectors
              .map((sel) => rail.querySelector(sel))
              .filter((node): node is Element => node instanceof Element)
          : [];

        const mosaicLinks = mosaicRef.current?.querySelectorAll(
          "[data-motion-hero-tile]",
        );

        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(nodes, {
            autoAlpha: 0,
            y: compact ? 12 : 26,
            duration: compact ? 0.45 : 0.92,
            stagger: compact ? 0.05 : 0.08,
          })
          .fromTo(
            mosaicLinks ?? [],
            {
              autoAlpha: 0,
              y: compact ? 10 : 20,
              scale: compact ? 0.99 : 0.95,
            },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: compact ? 0.42 : 0.75,
              stagger: compact ? 0.04 : 0.065,
            },
            "-=0.45",
          );
      });

      ScrollTrigger.refresh();

      return () => {
        mm.revert();
        ScrollTrigger.refresh();
      };
    },
    { dependencies: [motionEnabled, tiles], scope: shellRef },
  );

  return (
    <section
      ref={shellRef}
      aria-labelledby="home-hero-title"
      className={cn(
        "motion-hero-scope relative w-full overflow-x-clip border-b border-[var(--color-border)]/30 pb-14 pt-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div ref={backdropParallaxRef} className="absolute inset-0">
          <Image
            src={BRAND_MEDIA.heroBackdrop}
            alt=""
            fill
            priority
            className="object-cover object-center opacity-40 motion-hero-backdrop-motion"
            sizes="100vw"
          />
          <div
            className="motion-ambient-hero absolute inset-0 bg-gradient-to-b from-[var(--color-background-surface)] via-[var(--color-background-surface)]/92 to-[var(--color-background-surface)]"
            aria-hidden
          />
          <div
            className="motion-ambient-hero-right absolute inset-0 bg-gradient-to-r from-[var(--color-background-surface)] via-transparent to-[var(--color-background-surface)]/80"
            aria-hidden
          />
        </div>
      </div>

      <HomeStage>
        <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-12 xl:gap-16">
          <div
            ref={copyRailRef}
            className="relative z-10 max-w-2xl space-y-5 lg:space-y-6"
          >
            <p
              data-motion-hero-copy="kicker"
              className="text-sm font-bold uppercase tracking-[0.28em] text-[var(--color-text-accent)] sm:text-base"
            >
              {copy.kicker}
            </p>
            <h1
              id="home-hero-title"
              data-motion-hero-copy="title"
              className="font-[family-name:var(--font-family-sans)] text-[2rem] font-bold leading-[1.15] text-[var(--color-text-primary)] sm:text-[2.35rem] lg:text-[2.75rem]"
            >
              {copy.title}
            </h1>
            <p
              data-motion-hero-copy="description"
              className="text-base font-medium leading-relaxed text-[var(--color-text-primary)]/90 sm:text-lg"
            >
              {copy.description}
            </p>
            <div
              data-motion-hero-copy="ctas"
              className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <MagneticNudge strength={9}>
                <Link
                  href={buildNewsPath(locale)}
                  aria-label={copy.a11y.ctaPrimary}
                  className="motion-magnetic-target inline-flex min-h-12 min-w-[180px] items-center justify-center rounded-full bg-[var(--gradient-cta)] px-7 text-sm font-semibold text-[var(--color-text-primary)] shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-text-primary)] sm:text-base"
                >
                  {copy.ctaPrimary}
                </Link>
              </MagneticNudge>
              <MagneticNudge strength={6}>
                <Link
                  href={buildExplorePath(locale, "trends")}
                  aria-label={copy.a11y.ctaSecondary}
                  className="motion-magnetic-target inline-flex min-h-12 min-w-[180px] items-center justify-center rounded-full border border-[var(--color-border)]/60 bg-[var(--color-surface-glass)]/80 px-7 text-sm font-semibold text-[var(--color-text-primary)] backdrop-blur-sm transition-colors hover:border-[var(--color-brand-primary)]/50 hover:text-[var(--color-text-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)] sm:text-base"
                >
                  {copy.ctaSecondary}
                </Link>
              </MagneticNudge>
            </div>
          </div>

          <div className="relative z-10 w-full">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              {copy.a11y.livePicks}
            </p>
            <div
              ref={mosaicRef}
              aria-label={copy.a11y.heroBackdrop}
              className="relative overflow-hidden rounded-[24px] border border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)]/60 p-3 shadow-[var(--shadow-card)] backdrop-blur-md sm:p-4 motion-hero-mosaic"
            >
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {tiles.length > 0 ? (
                  tiles.map((game, index) => (
                    <Link
                      key={game.id}
                      data-motion-hero-tile=""
                      href={buildGamePath(locale, game.slug)}
                      className="group relative aspect-[3/4] overflow-hidden rounded-xl ring-1 ring-white/10 transition-transform duration-300 hover:z-10 hover:-translate-y-1 hover:ring-[var(--color-brand-primary)]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
                    >
                      <GameCoverImage
                        src={game.src}
                        alt={game.title}
                        fill
                        priority={index === 0}
                        loading={index === 0 ? undefined : "eager"}
                        className="transition-transform duration-500 group-hover:scale-[1.04]"
                        sizes="(max-width: 640px) 32vw, (max-width: 1024px) 22vw, 360px"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                        aria-hidden
                      />
                      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black via-black/85 to-transparent px-2 pb-2.5 pt-7 sm:px-2.5 sm:pb-3 sm:pt-8">
                        <p className="line-clamp-3 text-[10px] font-semibold leading-snug text-white sm:text-[11px] sm:leading-snug">
                          {game.title}
                        </p>
                      </div>
                    </Link>
                  ))
                ) : (
                  <Link
                    href={buildNewsPath(locale)}
                    className="relative col-span-3 aspect-[21/9] overflow-hidden rounded-xl ring-1 ring-white/10"
                    aria-label={copy.a11y.ctaPrimary}
                    data-motion-hero-tile=""
                  >
                    <Image
                      src={BRAND_MEDIA.heroCardAccent}
                      alt={copy.a11y.heroBackdrop}
                      fill
                      priority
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
                className="pointer-events-none absolute -right-8 -top-8 hidden h-24 w-24 rounded-full bg-[var(--color-brand-primary)]/35 blur-[32px] motion-hero-float sm:block"
                aria-hidden
              />
            </div>
          </div>
        </div>
      </HomeStage>
    </section>
  );
};
