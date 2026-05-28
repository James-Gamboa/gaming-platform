"use client";

import { Star } from "lucide-react";

import { formatPlaytimeHours } from "@/lib/playtime-estimates";
import type {
  GameCardMetricsCopy,
  GameCardPlaytimeChip,
  ResolvedGameCardMetadata,
} from "@/lib/game-card-metadata";
import type { Locale } from "@/lang/locales";
import { cn } from "@/lib/utils";

export type GameCardMetricsProps = {
  metadata: ResolvedGameCardMetadata;
  locale: Locale;
  copy: GameCardMetricsCopy;
  userRatingLabel: string;
  variant?: "hub" | "badge" | "spotlight";
  className?: string;
};

const playtimeLabel = (
  key: GameCardPlaytimeChip["key"],
  copy: GameCardMetricsCopy,
): string => {
  if (key === "main") {
    return copy.playtimeMain;
  }
  if (key === "extras") {
    return copy.playtimeExtras;
  }
  return copy.playtimeCompletionist;
};

const PlaytimeChipRow = ({
  chips,
  locale,
  copy,
  compact = false,
}: {
  chips: GameCardPlaytimeChip[];
  locale: Locale;
  copy: GameCardMetricsCopy;
  compact?: boolean;
}) => (
  <ul
    className={cn(
      "flex flex-wrap gap-1.5",
      compact ? "gap-1" : "gap-1.5",
    )}
    aria-label={copy.playtimeMain}
  >
    {chips.map((chip) => (
      <li key={chip.key}>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full border border-[var(--color-data-accent)]/30 bg-[var(--color-data-accent)]/10 backdrop-blur-sm",
            compact ? "px-2 py-0.5" : "px-2.5 py-1",
          )}
        >
          <span
            className={cn(
              "font-medium text-[var(--color-text-muted)]",
              compact ? "text-[0.6rem]" : "text-[0.65rem]",
            )}
          >
            {playtimeLabel(chip.key, copy)}
          </span>
          <span
            className={cn(
              "font-bold tabular-nums text-[var(--color-data-accent)]",
              compact ? "text-[0.65rem]" : "text-xs",
            )}
          >
            {formatPlaytimeHours(chip.hours, locale)}
          </span>
        </span>
      </li>
    ))}
  </ul>
);

const MetacriticBadge = ({
  score,
  size = "md",
}: {
  score: number;
  size?: "sm" | "md" | "lg";
}) => (
  <span
    className={cn(
      "inline-flex items-center justify-center rounded-full border border-[var(--color-brand-primary)]/40 bg-[var(--color-brand-primary)]/15 font-bold tabular-nums text-[var(--color-text-primary)] backdrop-blur-sm",
      size === "sm" && "min-w-[2.25rem] px-2.5 py-1 text-sm",
      size === "md" && "min-w-[2.5rem] px-3 py-1.5 text-base",
      size === "lg" && "min-w-[2.75rem] px-3.5 py-2 text-lg",
    )}
  >
    {score}
  </span>
);

export const GameCardMetrics = ({
  metadata,
  locale,
  copy,
  userRatingLabel,
  variant = "hub",
  className,
}: GameCardMetricsProps) => {
  const userRating =
    metadata.communityRating !== null
      ? metadata.communityRating.toFixed(1)
      : null;

  if (variant === "badge") {
    if (metadata.kind === "metacritic" && metadata.metacritic) {
      return <MetacriticBadge score={metadata.metacritic} size="sm" />;
    }
    if (metadata.kind === "playtime" && metadata.playtimeChips.length > 0) {
      return (
        <div className={className}>
          <PlaytimeChipRow
            chips={metadata.playtimeChips}
            locale={locale}
            copy={copy}
            compact
          />
        </div>
      );
    }
    if (userRating) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/45 px-2.5 py-1 text-xs font-semibold tabular-nums text-[var(--color-text-primary)] backdrop-blur-sm">
          <Star
            className="size-3 text-[var(--color-brand-primary)]"
            aria-hidden
          />
          {userRating}
        </span>
      );
    }
    return null;
  }

  if (variant === "spotlight") {
    if (metadata.kind === "metacritic" && metadata.metacritic) {
      return (
        <div className={className}>
          <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
            {copy.metacritic}
          </p>
          <p className="mt-1 font-[family-name:var(--font-family-display)] text-3xl font-bold tabular-nums text-[var(--color-brand-primary)]">
            {metadata.metacritic}
          </p>
        </div>
      );
    }
    if (metadata.kind === "playtime" && metadata.playtimeChips.length > 0) {
      return (
        <div className={cn("space-y-2", className)}>
          <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-[var(--color-data-accent)]">
            {copy.playtimeMain}
          </p>
          <PlaytimeChipRow
            chips={metadata.playtimeChips}
            locale={locale}
            copy={copy}
          />
        </div>
      );
    }
    return (
      <div className={className}>
        <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
          {copy.community}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-2xl font-bold tabular-nums">
          <Star
            className="size-5 fill-[var(--color-brand-primary)] text-[var(--color-brand-primary)]"
            aria-hidden
          />
          {userRating ?? "—"}
        </p>
      </div>
    );
  }

  /* hub variant */
  if (metadata.kind === "playtime" && metadata.playtimeChips.length > 0) {
    return (
      <div className={cn("space-y-2", className)}>
        <div className="col-span-2">
          <PlaytimeChipRow
            chips={metadata.playtimeChips}
            locale={locale}
            copy={copy}
          />
        </div>
        {userRating ? (
          <div className="flex items-baseline justify-between gap-2 text-xs text-[var(--color-text-primary)]/80 sm:text-sm">
            <span className="font-medium text-[var(--color-text-muted)]">
              {userRatingLabel}
            </span>
            <span className="flex items-center gap-1 font-semibold tabular-nums">
              <Star
                className="size-3.5 text-[var(--color-brand-primary)]"
                aria-hidden
              />
              {userRating}
            </span>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-x-2 gap-y-1 text-xs text-[var(--color-text-primary)]/80 sm:text-sm",
        className,
      )}
    >
      <div>
        <dt className="font-medium text-[var(--color-text-muted)]">
          {userRatingLabel}
        </dt>
        <dd className="flex items-center gap-1">
          {userRating ? (
            <>
              <Star
                className="size-3.5 shrink-0 text-[var(--color-brand-primary)]"
                aria-hidden
              />
              <span className="font-semibold tabular-nums">{userRating}</span>
            </>
          ) : (
            <span>—</span>
          )}
        </dd>
      </div>
      <div>
        {metadata.kind === "metacritic" && metadata.metacritic ? (
          <>
            <dt className="font-medium text-[var(--color-text-muted)]">
              {copy.metacritic}
            </dt>
            <dd className="font-[family-name:var(--font-family-display)] text-xl font-bold tabular-nums text-[var(--color-brand-primary)]">
              {metadata.metacritic}
            </dd>
          </>
        ) : (
          <>
            <dt className="font-medium text-[var(--color-text-muted)]">
              {copy.community}
            </dt>
            <dd className="font-semibold tabular-nums">
              {userRating ?? "—"}
            </dd>
          </>
        )}
      </div>
    </dl>
  );
};
