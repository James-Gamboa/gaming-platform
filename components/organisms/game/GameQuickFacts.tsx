import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { GameDetailExperienceProps } from "@/lib/game-detail-props";

export type GameQuickFactsProps = Pick<
  GameDetailExperienceProps,
  | "game"
  | "releasedLabel"
  | "playtimeLabel"
  | "developerNames"
  | "publisherNames"
  | "tagNames"
  | "copy"
> & {
  modeLabels: string[];
  className?: string;
};

const normalizeWebsiteHref = (raw: string): string => {
  const trimmed = raw.trim();
  if (!trimmed) {
    return trimmed;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
};

/** Visible label: full origin + path (no scheme) so nothing “hides”; still wraps in the layout. */
const formatWebsiteDisplay = (raw: string): string => {
  const href = normalizeWebsiteHref(raw);
  const noScheme = href.replace(/^https?:\/\//i, "").replace(/\/$/, "");
  try {
    return decodeURIComponent(noScheme);
  } catch {
    return noScheme;
  }
};

export const GameQuickFacts = ({
  game,
  releasedLabel,
  playtimeLabel,
  developerNames,
  publisherNames,
  tagNames,
  modeLabels,
  copy,
  className,
}: GameQuickFactsProps) => {
  const rows: Array<{ label: string; value: ReactNode }> = [
    { label: copy.facts.release, value: releasedLabel },
    { label: copy.facts.developers, value: developerNames },
    { label: copy.facts.publishers, value: publisherNames },
    {
      label: copy.facts.esrb,
      value: game.esrb_rating?.name ?? "—",
    },
    { label: copy.facts.playtime, value: playtimeLabel },
    {
      label: copy.facts.achievements,
      value:
        game.achievements_count > 0 ? String(game.achievements_count) : "—",
    },
    {
      label: copy.facts.modes,
      value: modeLabels.length > 0 ? modeLabels.join(" · ") : "—",
    },
    {
      label: copy.facts.website,
      value: game.website ? (
        <Link
          href={normalizeWebsiteHref(game.website)}
          target="_blank"
          rel="noopener noreferrer"
          title={normalizeWebsiteHref(game.website)}
          className="inline-block w-full max-w-full wrap-anywhere text-pretty leading-snug text-[var(--color-text-accent)] underline-offset-[0.2em] decoration-[var(--color-text-accent)]/80 hover:text-[var(--color-brand-highlight-end)] hover:underline hover:decoration-[var(--color-brand-highlight-end)] focus-visible:rounded-sm focus-visible:text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-text-primary)]"
        >
          {formatWebsiteDisplay(game.website)}
        </Link>
      ) : (
        "—"
      ),
    },
  ];

  return (
    <aside
      className={cn(
        "rounded-2xl border border-[var(--color-border)]/35 bg-[var(--color-surface-elevated)]/55 p-5 shadow-[var(--shadow-card)] backdrop-blur-md sm:p-6",
        className,
      )}
    >
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-text-accent)]">
        {copy.facts.title}
      </h2>
      <dl className="space-y-2.5 text-xs leading-snug sm:space-y-3 sm:text-sm sm:leading-normal">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid min-w-0 grid-cols-1 gap-x-2 gap-y-1 sm:grid-cols-[minmax(0,9rem)_minmax(0,1fr)]"
          >
            <dt className="min-w-0 text-[var(--color-text-primary)]/80 sm:pt-0.5">
              {row.label}
            </dt>
            <dd className="min-w-0 wrap-anywhere font-medium leading-relaxed text-[var(--color-text-primary)]">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
      {tagNames.length > 0 ? (
        <section className="mt-5 border-t border-[var(--color-border)]/30 pt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-primary)]/70">
            {copy.facts.tags}
          </p>
          <ul className="flex flex-wrap gap-2">
            {tagNames.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-[var(--color-border)]/40 bg-black/30 px-2.5 py-1 text-xs text-[var(--color-text-primary)]/90"
              >
                {tag}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </aside>
  );
};
