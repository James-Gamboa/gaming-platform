"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import { HomeStage } from "@/components/atoms/home/HomeStage";
import type {
  HomeNewReleasesFilterBarCopy,
  HomeNewReleasesGenreOption,
} from "@/components/molecules/home/HomeNewReleasesFilterBar";
import { type HomeNewReleaseCardCopy } from "@/components/molecules/home/HomeNewReleaseCard";
import type { HomeNewReleasesActiveSpotlightCopy } from "@/components/molecules/home/HomeNewReleasesActiveSpotlight";
import {
  HomeNewReleasesHero,
  type HomeNewReleasesHeroCopy,
} from "@/components/organisms/home/HomeNewReleasesHero";
import {
  HomeNewReleasesPagedGrid,
  type HomeNewReleasesCarouselLabels,
} from "@/components/organisms/home/HomeNewReleasesPagedGrid";
import { useMotionSettings } from "@/components/motion/motion-context";
import { ensureGsapPlugins } from "@/lib/motion/register-gsap";
import type { NewReleasesFilterValue } from "@/lib/rawg/new-releases-filters";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lang/locales";
import type { NewReleaseGameCard } from "@/types/new-release-game";

export type HomeNewReleasesExperienceProps = {
  locale: Locale;
  slides: NewReleaseGameCard[][];
  totalGameCount: number;
  genres: HomeNewReleasesGenreOption[];
  currentFilter: NewReleasesFilterValue;
  currentGenreId?: number;
  heroCopy: HomeNewReleasesHeroCopy;
  filterCopy: HomeNewReleasesFilterBarCopy;
  cardCopy: HomeNewReleaseCardCopy;
  spotlightCopy: HomeNewReleasesActiveSpotlightCopy;
  carouselLabels: HomeNewReleasesCarouselLabels;
  sectionAriaLabel: string;
  className?: string;
};

export const HomeNewReleasesExperience = ({
  locale,
  slides,
  totalGameCount,
  genres,
  currentFilter,
  currentGenreId,
  heroCopy,
  filterCopy,
  cardCopy,
  spotlightCopy,
  carouselLabels,
  sectionAriaLabel,
  className,
}: HomeNewReleasesExperienceProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const blobOrangeRef = useRef<HTMLDivElement>(null);
  const blobBlueRef = useRef<HTMLDivElement>(null);
  const { motionEnabled } = useMotionSettings();

  const carouselKey = `${currentFilter}-${currentGenreId ?? "all"}`;

  useGSAP(
    () => {
      if (!motionEnabled || !sectionRef.current) {
        return;
      }
      ensureGsapPlugins();

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (blobOrangeRef.current && blobBlueRef.current) {
          gsap.to(blobOrangeRef.current, {
            x: 28,
            y: -18,
            duration: 9,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
          gsap.to(blobBlueRef.current, {
            x: -22,
            y: 24,
            duration: 11,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
      });

      return () => mm.revert();
    },
    { dependencies: [motionEnabled], scope: sectionRef },
  );

  return (
    <section
      id="new-releases"
      ref={sectionRef}
      aria-label={sectionAriaLabel}
      className={cn(
        "relative isolate w-full overflow-hidden border-y border-[var(--color-border)]/15 py-16 sm:py-20 lg:py-24",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[var(--color-background-surface)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, black 20%, transparent 75%)",
        }}
      />
      <div
        ref={blobOrangeRef}
        aria-hidden
        className="pointer-events-none absolute -top-24 left-[8%] size-[min(42vw,28rem)] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-brand-primary)_22%,transparent)_0%,transparent_68%)] blur-3xl"
      />
      <div
        ref={blobBlueRef}
        aria-hidden
        className="pointer-events-none absolute top-[18%] right-[4%] size-[min(36vw,22rem)] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.12)_0%,transparent_70%)] blur-3xl"
      />

      <HomeStage className="relative z-[1]">
        <div className="mb-8 lg:mb-10">
          <HomeNewReleasesHero copy={heroCopy} sectionRef={sectionRef} />
        </div>

        <HomeNewReleasesPagedGrid
          key={carouselKey}
          locale={locale}
          genres={genres}
          filterCopy={filterCopy}
          currentFilter={currentFilter}
          currentGenreId={currentGenreId}
          slides={slides}
          cardCopy={cardCopy}
          spotlightCopy={spotlightCopy}
          carouselLabels={carouselLabels}
          totalGameCount={totalGameCount}
        />
      </HomeStage>
    </section>
  );
};
