"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

import {
  mergeSiteSearchIntoUrl,
  readSiteSearchQuery,
  SITE_SEARCH_QUERY_PARAM,
} from "@/lib/search/search-url";
import type { PlatformSearchResponse } from "@/types/platform-search";

const DEBOUNCE_MS = 180;
const MIN_QUERY_LENGTH = 2;

export type UsePlatformSearchOptions = {
  /** When false, skip writing `sq` to the address bar (e.g. dedicated /search page). */
  syncSiteQueryParam?: boolean;
  /** Seed from SSR (`q` on /search or `sq` elsewhere). */
  initialQuery?: string;
};

export const usePlatformSearch = (options: UsePlatformSearchOptions = {}) => {
  const { syncSiteQueryParam = true, initialQuery = "" } = options;
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const siteQueryFromUrl = searchParams.get(SITE_SEARCH_QUERY_PARAM) ?? "";

  const [query, setQueryState] = useState(
    () => initialQuery || siteQueryFromUrl,
  );
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<PlatformSearchResponse["results"]>([]);
  const [hasCredentials, setHasCredentials] = useState(true);
  const [activeIndex, setActiveIndex] = useState(-1);
  const abortRef = useRef<AbortController | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const urlSyncRef = useRef<string | null>(null);
  const requestSeqRef = useRef(0);

  const resetResults = useCallback(() => {
    setResults([]);
    setActiveIndex(-1);
    setLoading(false);
  }, []);

  const close = useCallback(() => {
    setActiveIndex(-1);
  }, []);

  const syncQueryToUrl = useCallback(
    (nextQuery: string) => {
      if (!syncSiteQueryParam || typeof window === "undefined") {
        return;
      }

      const nextUrl = mergeSiteSearchIntoUrl(
        pathname,
        window.location.search,
        nextQuery,
      );
      if (nextUrl === `${pathname}${window.location.search}`) {
        return;
      }

      window.history.replaceState(window.history.state, "", nextUrl);
      urlSyncRef.current = nextQuery.trim();
    },
    [pathname, syncSiteQueryParam],
  );

  const setQuery = useCallback(
    (value: string) => {
      setQueryState(value);
      syncQueryToUrl(value);
    },
    [syncQueryToUrl],
  );

  useEffect(() => {
    const fromUrl = (initialQuery || siteQueryFromUrl).trim();
    if (!fromUrl) {
      return;
    }
    if (urlSyncRef.current === fromUrl) {
      return;
    }
    urlSyncRef.current = fromUrl;
    setQueryState(fromUrl);
  }, [initialQuery, siteQueryFromUrl]);

  useEffect(() => {
    const handlePopState = () => {
      const next = readSiteSearchQuery(window.location.search);
      urlSyncRef.current = next;
      setQueryState(next);
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  useEffect(() => {
    const trimmed = query.trim();

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    abortRef.current?.abort();

    if (trimmed.length < MIN_QUERY_LENGTH) {
      resetResults();
      return;
    }

    debounceRef.current = setTimeout(() => {
      const requestSeq = ++requestSeqRef.current;
      const controller = new AbortController();
      abortRef.current = controller;
      setLoading(true);

      void (async () => {
        try {
          const res = await fetch(
            `/api/search?q=${encodeURIComponent(trimmed)}`,
            { signal: controller.signal },
          );
          if (requestSeq !== requestSeqRef.current) {
            return;
          }
          if (!res.ok) {
            return;
          }
          const data = (await res.json()) as PlatformSearchResponse;
          if (requestSeq !== requestSeqRef.current) {
            return;
          }
          setResults(data.results);
          setHasCredentials(data.hasCredentials);
          setActiveIndex(data.results.length > 0 ? 0 : -1);
        } catch {
          if (
            controller.signal.aborted ||
            requestSeq !== requestSeqRef.current
          ) {
            return;
          }
        } finally {
          if (requestSeq === requestSeqRef.current) {
            setLoading(false);
          }
        }
      })();
    }, DEBOUNCE_MS);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
      abortRef.current?.abort();
    };
  }, [query, resetResults]);

  const moveActive = useCallback(
    (delta: number) => {
      if (results.length === 0) {
        return;
      }
      setActiveIndex((prev) => {
        if (prev < 0) {
          return 0;
        }
        const next = (prev + delta + results.length) % results.length;
        return next;
      });
    },
    [results.length],
  );

  const clearQuery = useCallback(() => {
    setQuery("");
    resetResults();
  }, [resetResults, setQuery]);

  return {
    query,
    setQuery,
    clearQuery,
    close,
    loading,
    results,
    hasCredentials,
    activeIndex,
    setActiveIndex,
    moveActive,
    resetResults,
    minQueryLength: MIN_QUERY_LENGTH,
    isRefreshing: loading && results.length > 0,
  };
};
