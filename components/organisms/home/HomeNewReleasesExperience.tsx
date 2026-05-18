"use client";

import { Suspense, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import { HomeStage } from "@/components/atoms/home/HomeStage";
import {
  HomeNewReleasesFilterBar,
  type HomeNewReleasesFilterBarCopy,
  type HomeNewReleasesGenreOption,
} from "@/components/molecules/home/HomeNewReleasesFilterBar";
import {
  HomeNewReleaseCard,
  type HomeNewReleaseCardCopy,
} from "@/components/molecules/home/HomeNewReleaseCard";
import {
  HomeNewReleasesHero,
  type HomeNewReleasesHeroCopy,
} from "@/components/organisms/home/HomeNewReleasesHero";
import { useMotionSettings } from "@/components/motion/motion-context";
import { ensureGsapPlugins } from "@/lib/motion/register-gsap";
import type { NewReleasesFilterValue } from "@/lib/rawg/new-releases-filters";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lang/locales";
import type { NewReleaseCardLayout, NewReleaseGameCard } from "@/types/new-release-game";

export type HomeNewReleasesExperienceProps = {
  locale: Locale;
  games: NewReleaseGameCard[];
  genres: HomeNewReleasesGenreOption[];
  currentFilter: NewReleasesFilterValue;
  currentGenreId?: number;
  heroCopy: HomeNewReleasesHeroCopy;
  filterCopy: HomeNewReleasesFilterBarCopy;
  cardCopy: HomeNewReleaseCardCopy;
  sectionAriaLabel: string;
  listAriaLabel: string;
  className?: string;
};

const bentoClassForLayout = (layout: NewReleaseCardLayout): string => {
  if (layout === "featured") {
    return "lg:col-span-2 lg:row-span-2";
  }
  return "lg:col-span-1";
};

export const HomeNewReleasesExperience = ({
  locale,
  games,
  genres,
  currentFilter,
  currentGenreId,
  heroCopy,
  filterCopy,
  cardCopy,
  sectionAriaLabel,
  listAriaLabel,
  className,
}: HomeNewReleasesExperienceProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const blobOrangeRef = useRef<HTMLDivElement>(null);
  const blobBlueRef = useRef<HTMLDivElement>(null);
  const { motionEnabled } = useMotionSettings();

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

        if (gridRef.current) {
          const cards = gridRef.current.querySelectorAll("[data-nr-card]");
          gsap.fromTo(
            cards,
            { autoAlpha: 0, y: 36, filter: "blur(8px)" },
            {
              autoAlpha: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.75,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: gridRef.current,
                start: "top 86%",
                toggleActions: "play none none none",
              },
            },
          );
        }
      });

      return () => mm.revert();
    },
    { dependencies: [motionEnabled, games], scope: sectionRef },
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
        className="pointer-events-none absolute -top-24 left-[8%] size-[min(42vw,28rem)] rounded-full bg-[radial-gradient(circle,rgba(250,144,33,0.22)_0%,transparent_68%)] blur-3xl"
      />
      <div
        ref={blobBlueRef}
        aria-hidden
        className="pointer-events-none absolute top-[18%] right-[4%] size-[min(36vw,22rem)] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.12)_0%,transparent_70%)] blur-3xl"
      />

      <HomeStage className="relative z-[1]">
        <div className="mb-8 flex flex-col gap-6 lg:mb-10 lg:gap-8">
          <HomeNewReleasesHero copy={heroCopy} sectionRef={sectionRef} />
          <Suspense fallback={null}>
            <HomeNewReleasesFilterBar
              locale={locale}
              genres={genres}
              copy={filterCopy}
              currentFilter={currentFilter}
              currentGenreId={currentGenreId}
            />
          </Suspense>
        </div>

        <ul
          ref={gridRef}
          aria-label={listAriaLabel}
          className="flex gap-3 overflow-x-auto overscroll-x-contain pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory sm:gap-4 lg:grid lg:grid-flow-dense lg:grid-cols-4 lg:auto-rows-[minmax(14rem,auto)] lg:gap-4 lg:overflow-visible lg:pb-0"
        >
          {games.map((game) => (
            <li
              key={game.id}
              data-nr-card
              className={cn(
                "h-full shrink-0 snap-center lg:shrink",
                bentoClassForLayout(game.layout),
              )}
            >
              <HomeNewReleaseCard game={game} copy={cardCopy} className="h-full lg:w-full" />
            </li>
          ))}
        </ul>
      </HomeStage>
    </section>
  );
};
