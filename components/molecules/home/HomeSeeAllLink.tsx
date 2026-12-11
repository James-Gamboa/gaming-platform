import Link from "next/link";

import { interactivePointerClassName } from "@/lib/styles/interactive";
import { cn } from "@/lib/utils";

export type HomeSeeAllLinkProps = {
  href: string;
  label: string;
  ariaLabel: string;
  className?: string;
};

export const HomeSeeAllLink = ({
  href,
  label,
  ariaLabel,
  className,
}: HomeSeeAllLinkProps) => {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={cn(
        interactivePointerClassName,
        "inline-flex min-h-11 items-center justify-center rounded-[10px] px-6 py-2 font-[family-name:var(--font-family-display)] text-xl font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-text-primary)]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]",
        "bg-[var(--color-surface-glass)] backdrop-blur-[var(--blur-backdrop-soft)]",
        className,
      )}
    >
      {label}
    </Link>
  );
};
