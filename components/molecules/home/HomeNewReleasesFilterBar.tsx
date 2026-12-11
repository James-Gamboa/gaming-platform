"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useRef, useTransition } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  CalendarClock,
  Flame,
  Gamepad2,
  Rocket,
  Star,
  type LucideIcon,
} from "lucide-react";

import { useMotionSettings } from "@/components/motion/motion-context";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { ensureGsapPlugins } from "@/lib/motion/register-gsap";
import {
  NEW_RELEASES_PRIMARY_FILTER_VALUES,
  type NewReleasesFilterValue,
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
  /** `bar` = horizontal tabs; `rail` = vertical stack for desktop sidebar. */
  layout?: "bar" | "rail";
  className?: string;
};

const FILTER_ICONS: Record<
  (typeof NEW_RELEASES_PRIMARY_FILTER_VALUES)[number],
  LucideIcon
> = {
  last14: CalendarClock,
  upcoming: Rocket,
  added: Flame,
  popular: Star,
  indie: Gamepad2,
};

export const HomeNewReleasesFilterBar = ({
  locale,
  genres,
  copy,
  currentFilter,
  currentGenreId,
  layout = "bar",
  className,
}: HomeNewReleasesFilterBarProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();
  const railRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const { motionEnabled } = useMotionSettings();
  const isRail = layout === "rail";

  const basePath = useMemo(() => `/${locale}`, [locale]);
  const activeKey = NEW_RELEASES_PRIMARY_FILTER_VALUES.includes(
    currentFilter as (typeof NEW_RELEASES_PRIMARY_FILTER_VALUES)[number],
  )
    ? (currentFilter as (typeof NEW_RELEASES_PRIMARY_FILTER_VALUES)[number])
    : "last14";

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
    (value: NewReleasesFilterValue) => {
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

  const moveIndicator = useCallback(
    (button: HTMLButtonElement | null) => {
      if (isRail) {
        return;
      }
      const rail = railRef.current;
      const indicator = indicatorRef.current;
      if (!rail || !indicator || !button) {
        return;
      }
      const railRect = rail.getBoundingClientRect();
      const btnRect = button.getBoundingClientRect();
      const x = btnRect.left - railRect.left + rail.scrollLeft;
      gsap.to(indicator, {
        x,
        width: btnRect.width,
        duration: motionEnabled ? 0.45 : 0,
        ease: "power3.out",
      });
    },
    [isRail, motionEnabled],
  );

  useGSAP(
    () => {
      if (isRail || !railRef.current) {
        return;
      }
      ensureGsapPlugins();
      const activeButton = railRef.current.querySelector<HTMLButtonElement>(
        `[data-filter-key="${activeKey}"]`,
      );
      moveIndicator(activeButton);
    },
    {
      dependencies: [activeKey, isRail, moveIndicator],
      scope: railRef,
      revertOnUpdate: true,
    },
  );

  const showGenreSelect = currentFilter === "genres";

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-3 rounded-[1.25rem] border border-white/10 bg-[var(--color-surface-glass)]/45 backdrop-blur-xl transition-opacity",
        isRail ? "p-3" : "p-3 sm:p-4",
        pending ? "opacity-70" : "opacity-100",
        className,
      )}
    >
      <span className="sr-only">{copy.filterLabel}</span>

      <div
        ref={railRef}
        role="tablist"
        aria-label={copy.filterLabel}
        className={cn(
          "relative",
          isRail
            ? "flex flex-col gap-1"
            : "flex gap-2 overflow-x-auto overscroll-x-contain pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory",
        )}
      >
        {!isRail ? (
          <span
            ref={indicatorRef}
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 z-0 h-full min-w-[7rem] rounded-full border border-[var(--color-brand-primary)]/30 bg-[var(--color-brand-primary)]/12 shadow-[0_0_28px_color-mix(in_srgb,var(--color-brand-primary)_18%,transparent)]"
            style={{ width: 120 }}
          />
        ) : null}

        {NEW_RELEASES_PRIMARY_FILTER_VALUES.map((key) => {
          const Icon = FILTER_ICONS[key];
          const isActive = activeKey === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              data-filter-key={key}
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              className={cn(
                "relative z-[1] inline-flex items-center gap-2 font-semibold transition-[color,transform,background-color,border-color] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]",
                isRail
                  ? cn(
                      "w-full rounded-xl px-3 py-2.5 text-left text-sm",
                      isActive
                        ? "border border-[var(--color-brand-primary)]/35 bg-[var(--color-brand-primary)]/12 text-[var(--color-text-primary)] shadow-[0_0_20px_color-mix(in_srgb,var(--color-brand-primary)_12%,transparent)]"
                        : "border border-transparent text-[var(--color-text-muted)] hover:border-white/10 hover:bg-white/5 hover:text-[var(--color-text-primary)]",
                    )
                  : cn(
                      "shrink-0 snap-start rounded-full px-4 py-2.5 text-sm",
                      isActive
                        ? "text-[var(--color-text-primary)]"
                        : "text-[var(--color-text-muted)] hover:-translate-y-0.5 hover:text-[var(--color-text-primary)]",
                    ),
              )}
              onClick={(event) => {
                handleFilterChange(key);
                moveIndicator(event.currentTarget);
              }}
              onKeyDown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") {
                  return;
                }
                event.preventDefault();
                handleFilterChange(key);
                moveIndicator(event.currentTarget);
              }}
            >
              <Icon className="size-4 shrink-0" aria-hidden />
              <span
                className={cn(isRail ? "leading-snug" : "whitespace-nowrap")}
              >
                {copy.options[key]}
              </span>
            </button>
          );
        })}
      </div>

      {showGenreSelect ? (
        <label className="flex min-w-0 flex-col gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
          <span>{copy.genreLabel}</span>
          <NativeSelect
            aria-label={copy.genreLabel}
            value={currentGenreId ? String(currentGenreId) : ""}
            onChange={(e) => {
              handleGenreChange(e.target.value);
            }}
            className="w-full min-w-0"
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
