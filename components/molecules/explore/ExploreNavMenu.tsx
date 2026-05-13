"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { buttonVariants } from "@/components/ui/button-variants";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { buildExplorePath } from "@/lib/home-nav";
import type { ExploreDesk } from "@/lib/explore-desk";
import type { Locale } from "@/lang/locales";
import { cn } from "@/lib/utils";

export type ExploreNavMenuProps = {
  locale: Locale;
  triggerLabel: string;
  ariaLabel: string;
  items: { desk: ExploreDesk; label: string }[];
};

export const ExploreNavMenu = ({
  locale,
  triggerLabel,
  ariaLabel,
  items,
}: ExploreNavMenuProps) => {
  return (
    <Popover>
      <PopoverTrigger
        type="button"
        aria-label={ariaLabel}
        className={cn(
          buttonVariants({ variant: "ghost", size: "default" }),
          "inline-flex items-center gap-1 px-2 text-base font-normal text-[var(--color-text-primary)] hover:text-[var(--color-text-accent)]",
        )}
      >
        {triggerLabel}
        <ChevronDown className="size-4 opacity-70" aria-hidden />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-56 border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)] p-2"
      >
        <ul className="flex flex-col gap-1">
          {items.map((item) => (
            <li key={item.desk}>
              <Link
                href={buildExplorePath(locale, item.desk)}
                className="block rounded-md px-3 py-2 text-sm text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-brand-primary)]/10 hover:text-[var(--color-text-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
};
