import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

export type HomeServiceTileProps = {
  title: string;
  href: string;
  ariaLabel: string;
  icon: ReactNode;
  className?: string;
};

export const HomeServiceTile = ({
  title,
  href,
  ariaLabel,
  icon,
  className,
}: HomeServiceTileProps) => {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={cn(
        "group flex min-h-[170px] w-full max-w-[13.75rem] flex-col items-center gap-3 text-center transition-transform duration-200 hover:-translate-y-0.5 sm:max-w-[220px]",
        className,
      )}
    >
      <span className="flex size-[65px] shrink-0 items-center justify-center rounded-full bg-[var(--color-palette-white)] text-[var(--color-palette-black)] shadow-[var(--shadow-card)] ring-1 ring-white/40 transition-transform group-hover:scale-[1.04]">
        {icon}
      </span>
      <span className="max-w-[220px] px-1 text-base font-medium leading-[187.5%] text-[var(--color-text-primary)]">
        {title}
      </span>
      <ArrowRight
        aria-hidden
        className="size-[21px] text-[var(--color-brand-deep)] transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </Link>
  );
};
