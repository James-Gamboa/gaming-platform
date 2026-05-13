import Image from "next/image";
import type { CSSProperties } from "react";

import { HomeStage } from "@/components/atoms/home/HomeStage";
import { HomeSeeAllLink } from "@/components/molecules/home/HomeSeeAllLink";
import { buildNewsPath } from "@/lib/home-nav";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lang/locales";
import type { HomeProjectTile } from "@/types/home-project-tile";

const ROW1_COLS =
  "minmax(0,calc((100% - 54px) * 382 / 1116)) minmax(0,calc((100% - 54px) * 382 / 1116)) minmax(0,calc((100% - 54px) * 352 / 1116))";
const ROW2_COLS =
  "minmax(0,calc((100% - 54px) * 246 / 1116)) minmax(0,calc((100% - 54px) * 401 / 1116)) minmax(0,calc((100% - 54px) * 469 / 1116))";

export type HomeGamingShowcaseSectionProps = {
  locale: Locale;
  projectTiles: HomeProjectTile[];
  copy: {
    title: string;
    subtitle: string;
    seeAll: string;
    a11y: {
      section: string;
      tile: string;
      seeAllProjects: string;
    };
  };
  className?: string;
};

export const HomeGamingShowcaseSection = ({
  locale,
  projectTiles,
  copy,
  className,
}: HomeGamingShowcaseSectionProps) => {
  const rowOne = projectTiles.slice(0, 3);
  const rowTwo = projectTiles.slice(3, 6);

  return (
    <section
      id="showcase"
      aria-label={copy.a11y.section}
      className={cn("w-full py-16 sm:py-20 lg:py-24", className)}
    >
      <HomeStage>
        <div className="flex w-full flex-col items-center gap-8 text-center">
          <div className="w-full max-w-none space-y-4 text-balance">
            <h2 className="font-[family-name:var(--font-family-sans)] text-[1.75rem] font-bold leading-[187.5%] text-[var(--color-text-primary)] sm:text-[1.875rem]">
              {copy.title}
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-text-primary)]">
              {copy.subtitle}
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 flex w-full max-w-none flex-col gap-y-6 md:gap-y-[33px] lg:max-w-[1170px]">
          <div
            className="flex flex-col gap-4 md:grid md:gap-x-[27px]"
            style={{ gridTemplateColumns: ROW1_COLS } as CSSProperties}
          >
            {rowOne.map((tile) => (
              <div
                key={tile.id}
                className="relative aspect-video w-full overflow-hidden rounded-[20px] shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1 md:aspect-[382/223]"
              >
                <Image
                  src={tile.imageSrc}
                  alt={tile.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <div
            className="flex flex-col gap-4 md:grid md:gap-x-[27px]"
            style={{ gridTemplateColumns: ROW2_COLS } as CSSProperties}
          >
            {rowTwo.map((tile, index) => {
              const aspectClass =
                index === 0
                  ? "md:aspect-[246/223]"
                  : index === 1
                    ? "md:aspect-[401/223]"
                    : "md:aspect-[469/223]";
              return (
                <div
                  key={tile.id}
                  className={cn(
                    "relative aspect-video w-full overflow-hidden rounded-[20px] shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1",
                    aspectClass,
                  )}
                >
                  <Image
                    src={tile.imageSrc}
                    alt={tile.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover"
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex w-full justify-center">
          <HomeSeeAllLink
            href={buildNewsPath(locale)}
            label={copy.seeAll}
            ariaLabel={copy.a11y.seeAllProjects}
          />
        </div>
      </HomeStage>
    </section>
  );
};
