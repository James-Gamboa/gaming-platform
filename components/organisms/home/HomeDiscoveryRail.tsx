import Link from "next/link";

import { HomeStage } from "@/components/atoms/home/HomeStage";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { buildExplorePath } from "@/lib/home-nav";
import type { ExploreDesk } from "@/lib/explore-desk";
import { EXPLORE_DESK_VALUES } from "@/lib/explore-desk";
import type { Locale } from "@/lang/locales";
import { cn } from "@/lib/utils";

export type HomeDiscoveryRailProps = {
  locale: Locale;
  title: string;
  deskLabels: Record<ExploreDesk, string>;
  className?: string;
};

const DESK_ACCENTS: Record<ExploreDesk, string> = {
  trends: "from-[var(--color-brand-primary)]/25 to-transparent",
  esports: "from-[var(--color-data-accent)]/20 to-transparent",
  "top-games": "from-[var(--color-brand-accent)]/25 to-transparent",
  "new-releases": "from-white/10 to-transparent",
  community: "from-[var(--color-brand-deep)]/30 to-transparent",
};

export const HomeDiscoveryRail = ({
  locale,
  title,
  deskLabels,
  className,
}: HomeDiscoveryRailProps) => {
  return (
    <section
      aria-labelledby="home-discovery-rail-heading"
      className={cn(
        "border-y border-[var(--color-border)]/20 bg-[var(--gradient-section-atmosphere)] py-[var(--spacing-section-y)] sm:py-[var(--spacing-section-y-lg)]",
        className,
      )}
    >
      <HomeStage>
        <ScrollReveal y={28} duration={0.75}>
          <header className="mb-10">
            <h2
              id="home-discovery-rail-heading"
              className="font-[family-name:var(--font-family-display)] text-3xl font-bold leading-tight sm:text-4xl"
            >
              {title}
            </h2>
          </header>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {EXPLORE_DESK_VALUES.map((desk, index) => {
              const label = deskLabels[desk];
              return (
                <li key={desk} className="min-w-0">
                  <Link
                    href={buildExplorePath(locale, desk)}
                    className="group relative flex h-full min-h-[9rem] flex-col justify-end overflow-hidden rounded-[var(--radius-editorial)] border border-[var(--color-border)]/30 bg-black/40 p-5 transition hover:border-[var(--color-brand-primary)]/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
                  >
                    <span
                      className={cn(
                        "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80 transition group-hover:opacity-100",
                        DESK_ACCENTS[desk],
                      )}
                      aria-hidden
                    />
                    <span
                      className="relative mb-2 font-[family-name:var(--font-family-display)] text-4xl font-bold tabular-nums text-[var(--color-text-primary)]/20"
                      aria-hidden
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="relative text-lg font-semibold text-[var(--color-text-primary)]">
                      {label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </ScrollReveal>
      </HomeStage>
    </section>
  );
};
