import { GameCoverImage } from "@/components/atoms/game/GameCoverImage";
import { interactiveCardLinkClassName } from "@/lib/styles/interactive";
import { cn } from "@/lib/utils";

export type HomeDealCardProps = {
  href: string;
  thumbSrc: string;
  title: string;
  salePrice: string;
  normalPrice: string;
  /** Savings badge text, e.g. "-75%". */
  savingsLabel: string;
  storeName: string | null;
  /** Screen-reader hint that the link opens in a new tab. */
  newTabHint: string;
  className?: string;
};

export const HomeDealCard = ({
  href,
  thumbSrc,
  title,
  salePrice,
  normalPrice,
  savingsLabel,
  storeName,
  newTabHint,
  className,
}: HomeDealCardProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer sponsored"
    className={cn(
      "group flex w-full flex-col overflow-hidden rounded-[var(--radius-editorial)] border border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)] shadow-[var(--shadow-card)]",
      interactiveCardLinkClassName,
      className,
    )}
  >
    <div className="relative aspect-[231/87] w-full overflow-hidden bg-[var(--color-background-surface-warm)]">
      <GameCoverImage
        src={thumbSrc}
        alt=""
        fill
        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 320px"
        className="transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
    <div className="flex flex-1 flex-col gap-3 p-4">
      <h3 className="line-clamp-2 font-[family-name:var(--font-family-display)] text-base font-semibold leading-snug text-[var(--color-text-primary)]">
        {title}
        <span className="sr-only"> ({newTabHint})</span>
      </h3>
      <div className="mt-auto flex items-center justify-between gap-3">
        <span className="rounded-md bg-[var(--color-brand-primary)] px-2 py-1 font-[family-name:var(--font-family-mono)] text-sm font-bold text-[var(--color-text-on-brand)]">
          {savingsLabel}
        </span>
        <p className="flex items-baseline gap-2 font-[family-name:var(--font-family-mono)]">
          <s className="text-xs text-[var(--color-text-muted)]">
            {normalPrice}
          </s>
          <span className="text-base font-semibold text-[var(--color-text-primary)]">
            {salePrice}
          </span>
        </p>
      </div>
      {storeName ? (
        <p className="font-[family-name:var(--font-family-mono)] text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
          {storeName}
        </p>
      ) : null}
    </div>
  </a>
);
