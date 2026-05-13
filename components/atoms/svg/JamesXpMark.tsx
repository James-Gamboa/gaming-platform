import { cn } from "@/lib/utils";

export type JamesXpMarkProps = {
  className?: string;
  "aria-hidden"?: boolean;
};

/**
 * JamesXP wordmark-style mark — reads at small sizes (favicon + header).
 */
export const JamesXpMark = ({
  className,
  "aria-hidden": ariaHidden = true,
}: JamesXpMarkProps) => {
  return (
    <svg
      aria-hidden={ariaHidden}
      viewBox="0 0 40 40"
      className={cn("shrink-0 text-[var(--color-brand-primary)]", className)}
      fill="none"
    >
      <rect
        x="3"
        y="3"
        width="34"
        height="34"
        rx="9"
        stroke="currentColor"
        strokeWidth="2"
        opacity={0.35}
      />
      <path
        d="M11 12h5.5l4.5 7 4.5-7H31l-7.5 11.5L31 29h-5.5l-4-6.2-4 6.2H11l7.5-10.5L11 12Z"
        fill="currentColor"
      />
      <path
        d="M22 8v4M28 18h4M8 22h4M22 28v4"
        stroke="var(--color-text-primary)"
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity={0.85}
      />
    </svg>
  );
};
