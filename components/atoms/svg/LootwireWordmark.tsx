import { cn } from "@/lib/utils";

export type LootwireWordmarkProps = {
  className?: string;
  /** Accessible name; the visible text is the lowercase wordmark. */
  label?: string;
};

/** Lowercase "lootwire" wordmark in the display font, with "wire" in the loot accent. */
export const LootwireWordmark = ({
  className,
  label = "Lootwire",
}: LootwireWordmarkProps) => {
  return (
    <span
      role="img"
      aria-label={label}
      className={cn(
        "font-[family-name:var(--font-family-display)] text-xl font-extrabold leading-none tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-2xl",
        className,
      )}
    >
      <span aria-hidden="true">loot</span>
      <span aria-hidden="true" className="text-[var(--color-brand-primary)]">
        wire
      </span>
    </span>
  );
};
