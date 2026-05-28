"use client";

import { useRouter } from "next/navigation";
import { useCallback, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  buildExploreFiltersQueryString,
  type ExploreFilters,
  getDefaultSortForDesk,
  hasActiveExploreFilters,
} from "@/lib/explore-filters";
import type { ExploreDesk } from "@/lib/explore-desk";
import type { PlaytimeBand } from "@/lib/playtime-estimates";
import { cn } from "@/lib/utils";

export type ExploreFilterPanelCopy = {
  title: string;
  genreLabel: string;
  playtimeLabel: string;
  yearLabel: string;
  metacriticLabel: string;
  searchLabel: string;
  searchPlaceholder: string;
  clear: string;
  apply: string;
  playtimeOptions: Record<PlaytimeBand, string>;
  genreOptions: { id: number; label: string }[];
};

export type ExploreFilterPanelProps = {
  locale: string;
  desk: ExploreDesk;
  filters: ExploreFilters;
  copy: ExploreFilterPanelCopy;
  className?: string;
  variant?: "sidebar" | "drawer";
};

const updateFilters = (
  current: ExploreFilters,
  patch: Partial<ExploreFilters>,
): ExploreFilters => ({
  ...current,
  ...patch,
});

export const ExploreFilterPanel = ({
  locale,
  desk,
  filters,
  copy,
  className,
  variant = "sidebar",
}: ExploreFilterPanelProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const navigate = useCallback(
    (next: ExploreFilters) => {
      const qs = buildExploreFiltersQueryString(desk, next);
      startTransition(() => {
        router.push(`/${locale}/explore${qs}`, { scroll: false });
      });
    },
    [desk, locale, router],
  );

  const handleClear = () => {
    navigate({ sort: getDefaultSortForDesk(desk) });
  };

  const shellClass =
    variant === "drawer"
      ? "rounded-[var(--radius-editorial)] border border-[var(--color-border)]/30 bg-[var(--color-surface-elevated)]/90 p-4 backdrop-blur-md"
      : "rounded-[var(--radius-editorial)] border border-[var(--color-border)]/25 bg-black/30 p-5 backdrop-blur-sm";

  return (
    <aside
      aria-label={copy.title}
      className={cn(shellClass, className, isPending && "opacity-80")}
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-text-accent)]">
          {copy.title}
        </h2>
        {hasActiveExploreFilters(desk, filters) ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-8 text-xs text-[var(--color-text-muted)]"
            onClick={handleClear}
          >
            {copy.clear}
          </Button>
        ) : null}
      </div>

      <div className="space-y-5">
        <div className="space-y-2">
          <label
            htmlFor="explore-search"
            className="text-xs font-medium text-[var(--color-text-muted)]"
          >
            {copy.searchLabel}
          </label>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const fd = new FormData(event.currentTarget);
              const q = String(fd.get("q") ?? "").trim();
              navigate(
                updateFilters(filters, { search: q || undefined }),
              );
            }}
          >
            <Input
              id="explore-search"
              name="q"
              defaultValue={filters.search ?? ""}
              placeholder={copy.searchPlaceholder}
              className="border-[var(--color-border)]/40 bg-black/40"
            />
          </form>
        </div>

        <fieldset className="space-y-2">
          <legend className="text-xs font-medium text-[var(--color-text-muted)]">
            {copy.playtimeLabel}
          </legend>
          <div className="flex flex-wrap gap-2">
            {(
              Object.entries(copy.playtimeOptions) as [PlaytimeBand, string][]
            ).map(([band, label]) => {
              const active = filters.playtimeBand === band;
              return (
                <button
                  key={band}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    navigate(
                      updateFilters(filters, {
                        playtimeBand: active ? undefined : band,
                      }),
                    )
                  }
                  className={cn(
                    "rounded-[var(--radius-pill)] border px-3 py-1.5 text-xs font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-data-accent)]",
                    active
                      ? "border-[var(--color-data-accent)] bg-[var(--color-data-accent)]/12 text-[var(--color-data-accent)]"
                      : "border-[var(--color-border)]/40 text-[var(--color-text-primary)]/85 hover:border-[var(--color-data-accent)]/40",
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="space-y-2">
          <label
            htmlFor="explore-genre"
            className="text-xs font-medium text-[var(--color-text-muted)]"
          >
            {copy.genreLabel}
          </label>
          <select
            id="explore-genre"
            value={filters.genreId ?? ""}
            onChange={(event) => {
              const value = event.target.value;
              navigate(
                updateFilters(filters, {
                  genreId: value ? Number(value) : undefined,
                }),
              );
            }}
            className="w-full rounded-md border border-[var(--color-border)]/40 bg-black/40 px-3 py-2 text-sm text-[var(--color-text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
          >
            <option value="">—</option>
            {copy.genreOptions.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <label
              htmlFor="explore-year"
              className="text-xs font-medium text-[var(--color-text-muted)]"
            >
              {copy.yearLabel}
            </label>
            <Input
              id="explore-year"
              type="number"
              min={1970}
              max={2030}
              defaultValue={filters.year ?? ""}
              onBlur={(event) => {
                const raw = event.target.value.trim();
                navigate(
                  updateFilters(filters, {
                    year: raw ? Number(raw) : undefined,
                  }),
                );
              }}
              className="border-[var(--color-border)]/40 bg-black/40"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="explore-mc"
              className="text-xs font-medium text-[var(--color-text-muted)]"
            >
              {copy.metacriticLabel}
            </label>
            <Input
              id="explore-mc"
              type="number"
              min={0}
              max={100}
              defaultValue={filters.metacriticMin ?? ""}
              onBlur={(event) => {
                const raw = event.target.value.trim();
                navigate(
                  updateFilters(filters, {
                    metacriticMin: raw ? Number(raw) : undefined,
                  }),
                );
              }}
              className="border-[var(--color-border)]/40 bg-black/40"
            />
          </div>
        </div>
      </div>
    </aside>
  );
};
