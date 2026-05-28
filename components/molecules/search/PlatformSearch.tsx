"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type RefObject,
} from "react";
import { useRouter } from "next/navigation";
import { Loader2, Search, X } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import { PlatformSearchResultRow } from "@/components/molecules/search/PlatformSearchResultRow";
import { useMotionSettings } from "@/components/motion/motion-context";
import { usePlatformSearch } from "@/hooks/use-platform-search";
import {
  buildPlatformSearchPageHref,
  buildPlatformSearchResultHref,
} from "@/lib/search/platform-search-paths";
import { ensureGsapPlugins } from "@/lib/motion/register-gsap";
import { cn } from "@/lib/utils";
import type { PlatformSearchResult } from "@/types/platform-search";
import type { Locale } from "@/lang/locales";

export type PlatformSearchLabels = {
  placeholder: string;
  placeholderShort: string;
  openSearch: string;
  closeSearch: string;
  loading: string;
  empty: string;
  emptyHint: string;
  error: string;
  shortcutHint: string;
  viewAll: string;
  matchLabels: {
    game: string;
    genre: string;
    developer: string;
    franchise: string;
  };
  gamesCountTemplate: string;
  a11y: {
    combobox: string;
    results: string;
    clear: string;
  };
};

export type PlatformSearchProps = {
  locale: Locale;
  labels: PlatformSearchLabels;
  className?: string;
};

const formatMetaLine = (
  result: PlatformSearchResult,
  labels: PlatformSearchLabels,
): string | undefined => {
  if (result.type === "game") {
    const parts: string[] = [];
    if (result.genres.length > 0) {
      parts.push(result.genres.join(" · "));
    }
    if (result.metacritic != null) {
      parts.push(`MC ${result.metacritic}`);
    }
    if (result.released) {
      parts.push(result.released.slice(0, 4));
    }
    return parts.length > 0 ? parts.join(" · ") : undefined;
  }

  if (result.gamesCount > 0) {
    return labels.gamesCountTemplate.replace(
      "{count}",
      String(result.gamesCount),
    );
  }

  return undefined;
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

export const PlatformSearch = ({
  locale,
  labels,
  className,
}: PlatformSearchProps) => {
  const router = useRouter();
  const { motionEnabled } = useMotionSettings();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const mobileShellRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopActive, setDesktopActive] = useState(false);

  const {
    query,
    setQuery,
    clearQuery,
    close: closeSearch,
    loading,
    results,
    hasCredentials,
    activeIndex,
    setActiveIndex,
    moveActive,
    minQueryLength,
    isRefreshing,
  } = usePlatformSearch({ syncSiteQueryParam: true });

  const displayResults = results;

  const trimmed = query.trim();
  const showDropdown =
    desktopActive && (trimmed.length >= minQueryLength || loading);
  const showMobilePanel =
    mobileOpen && (trimmed.length >= minQueryLength || loading);
  const showEmptyState = (panelVisible: boolean) =>
    panelVisible &&
    !loading &&
    hasCredentials &&
    trimmed.length >= minQueryLength &&
    results.length === 0;
  const showErrorState = (panelVisible: boolean) =>
    panelVisible && !loading && !hasCredentials;

  const handleCloseAll = () => {
    closeSearch();
    setMobileOpen(false);
    setDesktopActive(false);
  };

  const handleNavigate = (result: PlatformSearchResult) => {
    const href = buildPlatformSearchResultHref(locale, result);
    handleCloseAll();
    clearQuery();
    router.push(href);
  };

  const handleViewAll = () => {
    if (trimmed.length < minQueryLength) {
      return;
    }
    router.push(buildPlatformSearchPageHref(locale, trimmed));
    handleCloseAll();
    clearQuery();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      handleCloseAll();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveActive(1);
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      moveActive(-1);
      return;
    }
    if (event.key === "Enter") {
      if (activeIndex >= 0 && displayResults[activeIndex]) {
        event.preventDefault();
        handleNavigate(displayResults[activeIndex]);
      } else if (trimmed.length >= minQueryLength) {
        event.preventDefault();
        handleViewAll();
      }
    }
  };

  useEffect(() => {
    if (!desktopActive) {
      return;
    }
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (rootRef.current?.contains(target)) {
        return;
      }
      setDesktopActive(false);
      closeSearch();
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [desktopActive, closeSearch]);

  useEffect(() => {
    const handleShortcut = (event: globalThis.KeyboardEvent) => {
      const isK = event.key.toLowerCase() === "k";
      if (!isK || !(event.metaKey || event.ctrlKey)) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      setMobileOpen(true);
      setDesktopActive(true);
      window.requestAnimationFrame(() => {
        if (window.matchMedia("(min-width: 1024px)").matches) {
          inputRef.current?.focus();
          return;
        }
        mobileInputRef.current?.focus();
      });
    };

    window.addEventListener("keydown", handleShortcut);
    return () => {
      window.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useGSAP(
    () => {
      ensureGsapPlugins();
      const panel = panelRef.current;
      const mobileShell = mobileShellRef.current;
      if (!panel && !mobileShell) {
        return;
      }

      const targets = [panel, mobileShell].filter(Boolean) as HTMLElement[];
      if (!motionEnabled) {
        gsap.set(targets, { clearProps: "all" });
        return;
      }

      if (showDropdown || showMobilePanel) {
        gsap.fromTo(
          targets,
          { autoAlpha: 0, y: -8 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.28,
            ease: "power2.out",
            stagger: 0.04,
          },
        );
      }
    },
    {
      dependencies: [showDropdown, showMobilePanel, motionEnabled],
      scope: rootRef,
    },
  );

  const renderResultsBody = (
    variant: "desktop" | "mobile",
    panelVisible: boolean,
  ) => (
    <div
      ref={variant === "desktop" ? panelRef : undefined}
      id={listId}
      role="listbox"
      aria-label={labels.a11y.results}
      className={cn(
        "overflow-hidden rounded-[18px] border border-[var(--color-border)]/35 bg-[var(--color-overlay-dark-medium)] shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-[var(--blur-backdrop-strong)]",
        variant === "desktop" &&
          "absolute left-0 right-0 top-[calc(100%+0.5rem)] z-[60]",
        variant === "mobile" && "mt-3",
      )}
    >
      <div
        className={cn(
          "max-h-[min(70vh,26rem)] overflow-y-auto overscroll-contain p-2 transition-opacity duration-200",
          isRefreshing && "opacity-80",
        )}
      >
        {loading && panelVisible && displayResults.length === 0 ? (
          <div className="flex items-center gap-3 px-3 py-8 text-sm text-[var(--color-text-muted)]">
            <Loader2 className="size-5 animate-spin text-[var(--color-brand-primary)]" />
            {labels.loading}
          </div>
        ) : null}

        {showErrorState(panelVisible) ? (
          <p className="px-3 py-8 text-center text-sm text-[var(--color-text-muted)]">
            {labels.error}
          </p>
        ) : null}

        {showEmptyState(panelVisible) ? (
          <div className="px-3 py-8 text-center">
            <p className="text-sm font-medium text-[var(--color-text-primary)]">
              {labels.empty}
            </p>
            <p className="mt-1 text-xs text-[var(--color-text-muted)]">
              {labels.emptyHint}
            </p>
          </div>
        ) : null}

        {displayResults.length > 0 ? (
          <ul className="flex flex-col gap-0.5">
            {displayResults.map((result, index) => {
              const optionId = `${listId}-option-${index}`;
              return (
                <li key={`${result.type}-${result.id}`}>
                  <PlatformSearchResultRow
                    id={optionId}
                    result={result}
                    active={index === activeIndex}
                    matchLabel={getMatchLabel(result, labels)}
                    metaLine={formatMetaLine(result, labels)}
                    onHover={() => {
                      setActiveIndex(index);
                    }}
                    onSelect={() => {
                      handleNavigate(result);
                    }}
                  />
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>

      {trimmed.length >= minQueryLength && !loading && hasCredentials ? (
        <div className="border-t border-[var(--color-border)]/25 p-2">
          <button
            type="button"
            onClick={handleViewAll}
            className="w-full rounded-[12px] px-3 py-2.5 text-center text-sm font-medium text-[var(--color-text-accent)] transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
          >
            {labels.viewAll}
          </button>
        </div>
      ) : null}
    </div>
  );

  const renderInput = (
    variant: "desktop" | "mobile",
    ref: RefObject<HTMLInputElement>,
    isActive: boolean,
  ) => (
    <div
      className={cn(
        "flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-border)]/40 bg-[var(--color-surface-glass)]/70 px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md transition-[border-color,box-shadow]",
        isActive &&
          "border-[var(--color-brand-primary)]/50 shadow-[0_0_0_1px_var(--color-brand-primary)]",
      )}
    >
      <Search
        className="size-4 shrink-0 text-[var(--color-text-accent)]"
        aria-hidden
      />
      <input
        ref={ref}
        type="text"
        inputMode="search"
        enterKeyHint="search"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          if (variant === "desktop") {
            setDesktopActive(true);
          }
        }}
        onFocus={() => {
          if (variant === "desktop") {
            setDesktopActive(true);
          }
        }}
        onKeyDown={handleKeyDown}
        placeholder={
          variant === "desktop" ? labels.placeholder : labels.placeholderShort
        }
        aria-label={labels.a11y.combobox}
        aria-expanded={variant === "desktop" ? showDropdown : showMobilePanel}
        aria-controls={
          (variant === "desktop" ? showDropdown : showMobilePanel)
            ? listId
            : undefined
        }
        aria-activedescendant={
          activeIndex >= 0 ? `${listId}-option-${activeIndex}` : undefined
        }
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        role="combobox"
        data-platform-search-input=""
        className="platform-search-input min-w-0 flex-1 bg-transparent text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
      />
      {loading ? (
        <Loader2
          className="size-4 shrink-0 animate-spin text-[var(--color-brand-primary)]"
          aria-hidden
        />
      ) : query.length > 0 ? (
        <button
          type="button"
          onClick={() => {
            clearQuery();
            ref.current?.focus();
          }}
          aria-label={labels.a11y.clear}
          className="rounded-full p-1 text-[var(--color-text-muted)] transition-colors hover:bg-white/10 hover:text-[var(--color-text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
        >
          <X className="size-4" aria-hidden />
        </button>
      ) : (
        <kbd className="hidden shrink-0 rounded-md border border-[var(--color-border)]/50 bg-black/30 px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-text-muted)] sm:inline">
          {labels.shortcutHint}
        </kbd>
      )}
    </div>
  );

  return (
    <>
      <div
        ref={rootRef}
        className={cn("relative hidden min-w-0 flex-1 lg:block", className)}
      >
        {renderInput("desktop", inputRef, desktopActive)}
        {showDropdown ? renderResultsBody("desktop", true) : null}
      </div>

      <div className="flex shrink-0 items-center gap-2 lg:hidden">
        <button
          type="button"
          aria-label={labels.openSearch}
          aria-expanded={mobileOpen}
          onClick={() => {
            if (mobileOpen) {
              handleCloseAll();
              return;
            }
            setMobileOpen(true);
            window.requestAnimationFrame(() => {
              mobileInputRef.current?.focus();
            });
          }}
          className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--color-border)]/40 bg-[var(--color-surface-glass)]/80 text-[var(--color-text-primary)] backdrop-blur-sm transition-colors hover:border-[var(--color-brand-primary)]/50 hover:text-[var(--color-text-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
        >
          <Search className="size-5" aria-hidden />
        </button>
      </div>

      {mobileOpen ? (
        <div
          className="fixed inset-0 z-[60] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={labels.a11y.combobox}
        >
          <button
            type="button"
            aria-label={labels.closeSearch}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={handleCloseAll}
          />
          <div
            ref={mobileShellRef}
            className="relative mx-3 mt-[max(0.75rem,env(safe-area-inset-top))] rounded-[20px] border border-[var(--color-border)]/35 bg-[var(--color-overlay-dark-medium)] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-[var(--blur-backdrop-strong)]"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                {labels.a11y.combobox}
              </p>
              <button
                type="button"
                onClick={handleCloseAll}
                aria-label={labels.closeSearch}
                className="inline-flex size-9 items-center justify-center rounded-full text-[var(--color-text-muted)] transition-colors hover:bg-white/10 hover:text-[var(--color-text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            {renderInput("mobile", mobileInputRef, true)}
            {showMobilePanel ? renderResultsBody("mobile", true) : null}
          </div>
        </div>
      ) : null}
    </>
  );
};
