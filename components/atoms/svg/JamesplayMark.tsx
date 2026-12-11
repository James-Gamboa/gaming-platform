import { cn } from "@/lib/utils";

export type JamesplayMarkProps = {
  className?: string;
  "aria-hidden"?: boolean;
};

/**
 * Jamesplay glyph: a bold "J" whose bowl cradles a rounded play triangle, with a coral
 * dot at the hook's tip. Pure inline SVG on a 32px grid; inherits `--color-brand-primary`
 * (lime) and stays legible at 16px.
 */
export const JamesplayMark = ({
  className,
  "aria-hidden": ariaHidden = true,
}: JamesplayMarkProps) => {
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
        d="M22 4v13a7 7 0 0 1-7 7h-2"
        stroke="var(--color-brand-primary, #c8ff2e)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 9v10l8.5-5z"
        fill="var(--color-brand-primary, #c8ff2e)"
        stroke="var(--color-brand-primary, #c8ff2e)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="24" r="2.5" fill="var(--color-signal, #ff5a36)" />
    </svg>
  );
};
