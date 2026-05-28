"use client";

import Link from "next/link";

import {
  buildExploreFiltersQueryString,
  type ExploreFilters,
} from "@/lib/explore-filters";
import { EXPLORE_DESK_VALUES, type ExploreDesk } from "@/lib/explore-desk";
import { getDefaultSortForDesk } from "@/lib/explore-filters";
import type { Locale } from "@/lang/locales";
import { cn } from "@/lib/utils";

export type ExploreDeskTabsProps = {
  locale: Locale;
  activeDesk: ExploreDesk;
  filters: ExploreFilters;
  labels: Record<ExploreDesk, string>;
  className?: string;
};

export const ExploreDeskTabs = ({
  locale,
  activeDesk,
  filters,
  labels,
  className,
}: ExploreDeskTabsProps) => {
  return (
    <nav
      aria-label="Discovery desks"
      className={cn(
        "flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      {EXPLORE_DESK_VALUES.map((desk) => {
        const active = desk === activeDesk;
        const basePath = `/${locale}/explore`;
        const nextFilters =
          desk === activeDesk
            ? filters
            : { sort: getDefaultSortForDesk(desk) };
        const href = `${basePath}${buildExploreFiltersQueryString(desk, nextFilters)}`;
        return (
          <Link
            key={desk}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "shrink-0 rounded-[var(--radius-pill)] border px-4 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]",
              active
                ? "border-[var(--color-brand-primary)] bg-[var(--color-brand-primary)] text-[var(--color-text-inverse)] shadow-[var(--shadow-glow-brand)]"
                : "border-[var(--color-border)]/35 bg-black/30 text-[var(--color-text-primary)]/90 hover:border-[var(--color-brand-primary)]/55 hover:text-[var(--color-text-accent)]",
            )}
          >
            {labels[desk]}
          </Link>
        );
      })}
    </nav>
  );
};
