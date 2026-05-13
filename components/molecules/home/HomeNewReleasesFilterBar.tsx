"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useTransition } from "react";

import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import {
  type NewReleasesFilterValue,
  NEW_RELEASES_FILTER_VALUES,
} from "@/lib/rawg/new-releases-filters";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lang/locales";

export type HomeNewReleasesGenreOption = {
  id: number;
  name: string;
};

export type HomeNewReleasesFilterBarCopy = {
  filterLabel: string;
  genreLabel: string;
  options: Record<NewReleasesFilterValue, string>;
  allGenres: string;
};

export type HomeNewReleasesFilterBarProps = {
  locale: Locale;
  genres: HomeNewReleasesGenreOption[];
  copy: HomeNewReleasesFilterBarCopy;
  currentFilter: NewReleasesFilterValue;
  currentGenreId?: number;
  className?: string;
};

export const HomeNewReleasesFilterBar = ({
  locale,
  genres,
  copy,
  currentFilter,
  currentGenreId,
  className,
}: HomeNewReleasesFilterBarProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  const basePath = useMemo(() => `/${locale}`, [locale]);

  const handlePushQuery = useCallback(
    (next: URLSearchParams) => {
      const qs = next.toString();
      const href = qs.length > 0 ? `${basePath}?${qs}` : basePath;
      startTransition(() => {
        router.push(href, { scroll: false });
      });
    },
    [basePath, router],
  );

  const handleFilterChange = useCallback(
    (value: string) => {
      const next = new URLSearchParams(searchParams.toString());
      next.set("releases", value);
      if (value !== "genres") {
        next.delete("genre");
      }
      handlePushQuery(next);
    },
    [handlePushQuery, searchParams],
  );

  const handleGenreChange = useCallback(
    (value: string) => {
      const next = new URLSearchParams(searchParams.toString());
      next.set("releases", "genres");
      if (value === "" || value === "all") {
        next.delete("genre");
      } else {
        next.set("genre", value);
      }
      handlePushQuery(next);
    },
    [handlePushQuery, searchParams],
  );

  const showGenreSelect = currentFilter === "genres";

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-3 rounded-[20px] border border-[var(--color-border)]/35 bg-[var(--color-surface-glass)]/60 p-4 backdrop-blur-md transition-opacity sm:flex-row sm:flex-wrap sm:items-end sm:gap-4",
        pending ? "opacity-70" : "opacity-100",
        className,
      )}
    >
      <label className="flex min-w-0 flex-1 flex-col gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
        <span>{copy.filterLabel}</span>
        <NativeSelect
          aria-label={copy.filterLabel}
          value={currentFilter}
          onChange={(e) => {
            handleFilterChange(e.target.value);
          }}
          className="w-full min-w-[min(100%,220px)] sm:w-auto"
        >
          {NEW_RELEASES_FILTER_VALUES.map((key) => (
            <NativeSelectOption key={key} value={key}>
              {copy.options[key]}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </label>

      {showGenreSelect ? (
        <label className="flex min-w-0 flex-1 flex-col gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
          <span>{copy.genreLabel}</span>
          <NativeSelect
            aria-label={copy.genreLabel}
            value={currentGenreId ? String(currentGenreId) : ""}
            onChange={(e) => {
              handleGenreChange(e.target.value);
            }}
            className="w-full min-w-[min(100%,220px)] sm:w-auto"
          >
            <NativeSelectOption value="">{copy.allGenres}</NativeSelectOption>
            {genres.map((g) => (
              <NativeSelectOption key={g.id} value={String(g.id)}>
                {g.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </label>
      ) : null}
    </div>
  );
};
