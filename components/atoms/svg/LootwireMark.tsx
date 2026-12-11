import { cn } from "@/lib/utils";

export type LootwireMarkProps = {
  className?: string;
  "aria-hidden"?: boolean;
};

/**
 * Lootwire glyph: a faceted loot gem with two signal arcs ("the wire").
 * Pure inline SVG; inherits `--color-brand-primary` (lime) and stays legible at 16px.
 */
export const LootwireMark = ({
  className,
  "aria-hidden": ariaHidden = true,
}: LootwireMarkProps) => {
  return (
    <svg
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      className={cn("size-8 shrink-0 sm:size-9", className)}
      aria-hidden={ariaHidden}
      focusable="false"
    >
      <path
        d="M21 6.5a5.5 5.5 0 0 1 5.5 5.5"
        stroke="var(--color-signal, #ff5a36)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M21 1.8A10.2 10.2 0 0 1 31.2 12"
        stroke="var(--color-signal, #ff5a36)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M7 15.5 11 11h8l4 4.5L15 29z"
        fill="var(--color-brand-primary, #c8ff2e)"
      />
      <path
        d="M7 15.5h16M11 11l4 4.5L19 11M15 15.5V29"
        stroke="var(--color-background-surface, #0a0b0d)"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
};
