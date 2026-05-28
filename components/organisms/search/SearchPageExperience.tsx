"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import type { PlatformSearchLabels } from "@/components/molecules/search/PlatformSearch";
import { PlatformSearchResultRow } from "@/components/molecules/search/PlatformSearchResultRow";
import { usePlatformSearch } from "@/hooks/use-platform-search";
import { homeStageClassName } from "@/constants/home-layout";
import { buildPlatformSearchResultHref } from "@/lib/search/platform-search-paths";
import { SEARCH_PAGE_QUERY_PARAM } from "@/lib/search/search-url";
import { cn } from "@/lib/utils";
import type { PlatformSearchResult } from "@/types/platform-search";
import type { Locale } from "@/lang/locales";

export type SearchPageExperienceProps = {
  locale: Locale;
  labels: PlatformSearchLabels;
  pageCopy: {
    title: string;
    subtitle: string;
    resultsHeading: string;
  };
  initialQuery: string;
  initialPayload: {
    results: PlatformSearchResult[];
    hasCredentials: boolean;
  };
};

const getMatchLabel = (
  result: PlatformSearchResult,
  labels: PlatformSearchLabels,
): string => {
  if (result.type === "game") {
    return labels.matchLabels.game;
  }
  if (result.type === "genre") {
    return labels.matchLabels.genre;
  }
  if (result.type === "developer") {
    return labels.matchLabels.developer;
  }
  return labels.matchLabels.franchise;
};

export const SearchPageExperience = ({
  locale,
  labels,
  pageCopy,
  initialQuery,
  initialPayload,
}: SearchPageExperienceProps) => {
  const router = useRouter();
  const urlSyncRef = useRef<string | null>(initialQuery.trim() || null);

  const {
    query,
    setQuery,
    loading,
    results,
    hasCredentials,
    minQueryLength,
    isRefreshing,
  } = usePlatformSearch({
    syncSiteQueryParam: false,
    initialQuery,
  });

  const trimmed = query.trim();
  const queryChanged = trimmed !== initialQuery.trim();
  const visibleResults =
    loading && results.length === 0 && initialPayload.results.length > 0
      ? initialPayload.results
      : queryChanged || results.length > 0 || loading
        ? results
        : initialPayload.results;
  const credentialsOk =
    !queryChanged && initialQuery.trim().length >= minQueryLength
      ? initialPayload.hasCredentials
      : hasCredentials;

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const next = trimmed;
    if (urlSyncRef.current === next) {
      return;
    }

    urlSyncRef.current = next;
    const url = new URL(window.location.href);
    if (next) {
      url.searchParams.set(SEARCH_PAGE_QUERY_PARAM, next);
    } else {
      url.searchParams.delete(SEARCH_PAGE_QUERY_PARAM);
    }
    window.history.replaceState(window.history.state, "", url.toString());
  }, [trimmed]);

  const handleNavigate = (result: PlatformSearchResult) => {
    router.push(buildPlatformSearchResultHref(locale, result));
  };

  return (
    <div className={homeStageClassName}>
      <header className="mb-8 max-w-3xl space-y-2">
        <h1 className="font-[family-name:var(--font-family-display)] text-3xl font-bold leading-tight sm:text-4xl">
          {pageCopy.title}
        </h1>
        <p className="text-base text-[var(--color-text-muted)]">
          {pageCopy.subtitle}
        </p>
      </header>

      <div className="mb-10 max-w-2xl">
        <div className="flex min-h-12 items-center gap-3 rounded-full border border-[var(--color-border)]/40 bg-[var(--color-surface-glass)]/80 px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md">
          <input
            type="text"
            inputMode="search"
            enterKeyHint="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
            }}
            placeholder={labels.placeholder}
            aria-label={labels.a11y.combobox}
            data-platform-search-input=""
            className="min-w-0 flex-1 bg-transparent text-base text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
          />
          {loading ? (
            <Loader2
              className="size-5 shrink-0 animate-spin text-[var(--color-brand-primary)]"
              aria-hidden
            />
          ) : null}
        </div>
      </div>

      <section aria-live="polite" aria-busy={loading}>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
          {pageCopy.resultsHeading}
        </h2>

        {!credentialsOk ? (
          <p className="text-sm text-[var(--color-text-muted)]">
            {labels.error}
          </p>
        ) : null}

        {credentialsOk &&
        trimmed.length >= minQueryLength &&
        !loading &&
        visibleResults.length === 0 ? (
          <div className="rounded-[20px] border border-dashed border-[var(--color-border)]/40 px-6 py-12 text-center">
            <p className="font-medium text-[var(--color-text-primary)]">
              {labels.empty}
            </p>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              {labels.emptyHint}
            </p>
          </div>
        ) : null}

        {visibleResults.length > 0 ? (
          <ul
            className={cn(
              "grid gap-2 transition-opacity duration-200 sm:grid-cols-2",
              isRefreshing && "opacity-70",
            )}
          >
            {visibleResults.map((result, index) => (
              <li key={`${result.type}-${result.id}`}>
                <PlatformSearchResultRow
                  id={`search-page-result-${index}`}
                  result={result}
                  active={false}
                  matchLabel={getMatchLabel(result, labels)}
                  onHover={() => {}}
                  onSelect={() => {
                    handleNavigate(result);
                  }}
                />
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    </div>
  );
};
