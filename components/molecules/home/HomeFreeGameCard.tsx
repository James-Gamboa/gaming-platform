import { GameCoverImage } from "@/components/atoms/game/GameCoverImage";
import { interactiveCardLinkClassName } from "@/lib/styles/interactive";
import { cn } from "@/lib/utils";

export type HomeFreeGameCardProps = {
  href: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  /** Short status chip, e.g. "Free now" or "Next week". */
  badge: string;
  /** Validity line, e.g. "Free until Dec 17". */
  dateLabel: string;
  isUpcoming: boolean;
  /** Screen-reader hint that the link opens in a new tab. */
  newTabHint: string;
  className?: string;
};

export const HomeFreeGameCard = ({
  href,
  imageSrc,
  imageAlt,
  title,
  badge,
  dateLabel,
  isUpcoming,
  newTabHint,
  className,
}: HomeFreeGameCardProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={cn(
      "group flex w-full flex-col gap-3",
      interactiveCardLinkClassName,
      className,
    )}
  >
    <div className="relative aspect-video w-full overflow-hidden rounded-[var(--radius-editorial)] bg-[var(--color-surface-elevated)] shadow-[var(--shadow-card)]">
      <GameCoverImage
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 400px"
        className="transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <span
        className={cn(
          "absolute left-3 top-3 rounded-md px-2 py-1 font-[family-name:var(--font-family-mono)] text-xs font-semibold uppercase tracking-wide",
          isUpcoming
            ? "bg-[var(--color-overlay-dark-strong)] text-[var(--color-text-primary)]"
            : "bg-[var(--color-brand-primary)] text-[var(--color-text-on-brand)]",
        )}
      >
        {badge}
      </span>
    </div>
    <div className="space-y-1 px-0.5">
      <h3 className="line-clamp-2 font-[family-name:var(--font-family-display)] text-lg font-semibold leading-snug text-[var(--color-text-primary)]">
        {title}
        <span className="sr-only"> ({newTabHint})</span>
      </h3>
      <p className="font-[family-name:var(--font-family-mono)] text-sm text-[var(--color-text-muted)]">
        {dateLabel}
      </p>
    </div>
  </a>
);
