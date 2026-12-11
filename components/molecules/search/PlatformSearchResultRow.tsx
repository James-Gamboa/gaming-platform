"use client";

import { Building2, Gamepad2, Layers, Tag } from "lucide-react";

import { GameCoverImage } from "@/components/atoms/game/GameCoverImage";
import { cn } from "@/lib/utils";
import type { PlatformSearchResult } from "@/types/platform-search";

export type PlatformSearchResultRowProps = {
  result: PlatformSearchResult;
  active: boolean;
  matchLabel: string;
  metaLine?: string;
  onSelect: () => void;
  onHover: () => void;
  id: string;
};

const ResultTypeIcon = ({ type }: { type: PlatformSearchResult["type"] }) => {
  const className = "size-5 text-[var(--color-text-accent)]";
  if (type === "game") {
    return <Gamepad2 className={className} aria-hidden />;
  }
  if (type === "genre") {
    return <Tag className={className} aria-hidden />;
  }
  if (type === "developer") {
    return <Building2 className={className} aria-hidden />;
  }
  return <Layers className={className} aria-hidden />;
};

export const PlatformSearchResultRow = ({
  result,
  active,
  matchLabel,
  metaLine,
  onSelect,
  onHover,
  id,
}: PlatformSearchResultRowProps) => {
  const title = result.type === "game" ? result.title : result.name;

  return (
    <button
      type="button"
      id={id}
      role="option"
      aria-selected={active}
      onMouseEnter={onHover}
      onClick={onSelect}
      className={cn(
        "flex w-full cursor-pointer items-center gap-3 rounded-[14px] px-3 py-2.5 text-left transition-colors",
        active
          ? "bg-[var(--color-brand-primary)]/15 ring-1 ring-[var(--color-brand-primary)]/40"
          : "hover:bg-white/5",
      )}
    >
      <div className="relative size-14 shrink-0 overflow-hidden rounded-[10px] bg-[var(--color-surface-elevated)] ring-1 ring-white/10">
        {result.imageUrl ? (
          <GameCoverImage
            src={result.imageUrl}
            alt=""
            fill
            sizes="56px"
          />
        ) : (
          <span className="flex size-full items-center justify-center bg-[image:var(--gradient-section-atmosphere)]">
            <ResultTypeIcon type={result.type} />
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-[var(--color-text-primary)]">
          {title}
        </p>
        {metaLine ? (
          <p className="mt-0.5 truncate text-xs text-[var(--color-text-muted)]">
            {metaLine}
          </p>
        ) : null}
        <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-[var(--color-text-accent)]">
          {matchLabel}
        </p>
      </div>
    </button>
  );
};
