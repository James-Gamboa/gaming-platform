import Link from "next/link";

import { GameCoverImage } from "@/components/atoms/game/GameCoverImage";
import { interactiveCardLinkClassName } from "@/lib/styles/interactive";
import { cn } from "@/lib/utils";

export type HomeLiveGameCardProps = {
  href: string;
  imageSrc: string;
  imageAlt: string;
  name: string;
  /** Pre-formatted viewer label (e.g. "12.4K watching"); omitted when unknown. */
  viewersLabel: string | null;
  className?: string;
};

export const HomeLiveGameCard = ({
  href,
  imageSrc,
  imageAlt,
  name,
  viewersLabel,
  className,
}: HomeLiveGameCardProps) => (
  <Link
    href={href}
    className={cn(
      "group flex w-full flex-col gap-3",
      interactiveCardLinkClassName,
      className,
    )}
  >
    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-editorial)] bg-[var(--color-surface-elevated)] shadow-[var(--shadow-card)]">
      <GameCoverImage
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 180px"
        className="transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
    <div className="space-y-1 px-0.5">
      <h3 className="line-clamp-2 font-[family-name:var(--font-family-display)] text-base font-semibold leading-snug text-[var(--color-text-primary)]">
        {name}
      </h3>
      {viewersLabel ? (
        <p className="flex items-center gap-2 font-[family-name:var(--font-family-mono)] text-sm text-[var(--color-text-muted)]">
          <span
            aria-hidden
            className="size-2 shrink-0 rounded-full bg-[var(--color-signal)]"
          />
          {viewersLabel}
        </p>
      ) : null}
    </div>
  </Link>
);
