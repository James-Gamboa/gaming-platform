"use client";

import { useRouter } from "next/navigation";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { parseExploreDesk, type ExploreDesk } from "@/lib/explore-desk";

export type ExploreDeskOption = {
  value: ExploreDesk;
  label: string;
};

export type ExploreDeskToolbarProps = {
  locale: string;
  currentDesk: ExploreDesk;
  options: ExploreDeskOption[];
  filterLabel: string;
  ariaLabel: string;
};

export const ExploreDeskToolbar = ({
  locale,
  currentDesk,
  options,
  filterLabel,
  ariaLabel,
}: ExploreDeskToolbarProps) => {
  const router = useRouter();
  const basePath = `/${locale}/explore`;

  const handleValueChange = (value: string | null) => {
    const desk = parseExploreDesk(value ?? undefined);
    router.push(`${basePath}?desk=${encodeURIComponent(desk)}`);
  };

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
      <label htmlFor="explore-desk-select" className="text-sm font-medium text-[var(--color-text-primary)]">
        {filterLabel}
      </label>
      <Select value={currentDesk} onValueChange={handleValueChange}>
        <SelectTrigger
          id="explore-desk-select"
          aria-label={ariaLabel}
          className="h-11 w-full max-w-md border-[var(--color-border)]/60 bg-[var(--color-surface-glass)] text-[var(--color-text-primary)] sm:w-[min(100%,22rem)]"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
