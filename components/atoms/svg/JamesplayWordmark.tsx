import { cn } from "@/lib/utils";

export type JamesplayWordmarkProps = {
  className?: string;
  /** Accessible name; the visible text is the lowercase wordmark. */
  label?: string;
};

/** Lowercase "jamesplay" wordmark in the display font, with "play" in the brand accent. */
export const JamesplayWordmark = ({
  className,
  label = "Jamesplay",
}: JamesplayWordmarkProps) => {
  return (
    <span
      role="img"
      aria-label={label}
      className={cn(
        "font-[family-name:var(--font-family-display)] text-xl font-extrabold leading-none tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-2xl",
        className,
      )}
    >
      <span aria-hidden="true">james</span>
      <span aria-hidden="true" className="text-[var(--color-brand-primary)]">
        play
      </span>
    </span>
  );
};
