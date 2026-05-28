"use client";

import { useCallback, useEffect, useState } from "react";
import { Share2 } from "lucide-react";

import { buttonVariants } from "@/components/ui/button-variants";
import {
  pushRecentlyViewed,
  type StoredGameRef,
} from "@/lib/game-client-storage";
import { cn } from "@/lib/utils";

export type GameHeroActionsProps = {
  gameRef: StoredGameRef;
  website: string | null;
  trailerTabId: string;
  copy: {
    share: string;
    shareCopied: string;
    officialSite: string;
    watchTrailer: string;
  };
};

export const GameHeroActions = ({
  gameRef,
  website,
  trailerTabId,
  copy,
}: GameHeroActionsProps) => {
  const [shareLabel, setShareLabel] = useState(copy.share);

  useEffect(() => {
    pushRecentlyViewed(gameRef);
  }, [gameRef]);

  const handleShare = useCallback(async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: gameRef.name, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setShareLabel(copy.shareCopied);
      window.setTimeout(() => setShareLabel(copy.share), 2000);
    } catch {
      /* user cancelled share */
    }
  }, [copy.share, copy.shareCopied, gameRef.name]);

  const handleScrollTrailer = useCallback(() => {
    const el = document.getElementById(trailerTabId);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    const trigger = document.querySelector<HTMLButtonElement>(
      `[data-game-tab="${trailerTabId}"]`,
    );
    trigger?.click();
  }, [trailerTabId]);

  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={handleScrollTrailer}
        className={cn(
          buttonVariants({ variant: "default", size: "lg" }),
          "h-11 rounded-full border-0 bg-[var(--color-brand-primary)] px-6 text-[var(--color-text-primary)] hover:bg-[var(--color-brand-accent)]",
        )}
      >
        {copy.watchTrailer}
      </button>
      {website ? (
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-11 rounded-full border-[var(--color-border)]/50 bg-[var(--color-surface-glass)] px-6 backdrop-blur-md",
          )}
        >
          {copy.officialSite}
        </a>
      ) : null}
      <button
        type="button"
        onClick={handleShare}
        className={cn(
          buttonVariants({ variant: "outline", size: "lg" }),
          "h-11 gap-2 rounded-full border-[var(--color-border)]/50 bg-[var(--color-surface-glass)] px-5 backdrop-blur-md",
        )}
      >
        <Share2 className="size-4" aria-hidden />
        {shareLabel}
      </button>
    </div>
  );
};
