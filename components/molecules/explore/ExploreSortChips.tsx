"use client";

import { useRouter } from "next/navigation";
import { useCallback, useTransition } from "react";

import {
  buildExploreFiltersQueryString,
  getDefaultSortForDesk,
  getSortOptionsForDesk,
  type ExploreFilters,
  type ExploreSortKey,
} from "@/lib/explore-filters";
import type { ExploreDesk } from "@/lib/explore-desk";
import type { Locale } from "@/lang/locales";
import { cn } from "@/lib/utils";

export type ExploreSortChipsProps = {
  locale: Locale;
  desk: ExploreDesk;
  filters: ExploreFilters;
  sortLabels: Record<ExploreSortKey, string>;
  ariaLabel: string;
  className?: string;
};

export const ExploreSortChips = ({
  locale,
  desk,
  filters,
  sortLabels,
  ariaLabel,
  className,
}: ExploreSortChipsProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const options = getSortOptionsForDesk(desk);
  const defaultSort = getDefaultSortForDesk(desk);

  const navigate = useCallback(
    (next: ExploreFilters) => {
      const qs = buildExploreFiltersQueryString(desk, next);
      startTransition(() => {
        router.push(`/${locale}/explore${qs}`, { scroll: false });
      });
    },
    [desk, locale, router],
  );

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2",
        isPending && "opacity-80",
        className,
      )}
      role="group"
      aria-label={ariaLabel}
    >
      {options.map((key) => {
        const active = filters.sort === key;
        const isDeskDefault = key === defaultSort;
        return (
          <button
            key={key}
            type="button"
            aria-pressed={active}
            onClick={() =>
              navigate({
                ...filters,
                sort: key,
              })
            }
            className={cn(
              "rounded-[var(--radius-pill)] border px-3.5 py-1.5 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]",
              active
                ? "border-[var(--color-brand-primary)] bg-[var(--color-brand-primary)] text-[var(--color-text-inverse)] shadow-[var(--shadow-glow-brand)]"
                : "border-[var(--color-border)]/35 bg-black/25 text-[var(--color-text-primary)]/88 hover:border-[var(--color-brand-primary)]/50",
              isDeskDefault && !active && "border-[var(--color-border)]/50",
            )}
          >
            {sortLabels[key]}
          </button>
        );
      })}
    </div>
  );
};
