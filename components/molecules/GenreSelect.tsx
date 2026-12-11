"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export type GenreSelectOption = { id: number; label: string };

export type GenreSelectProps = {
  id?: string;
  /** Selected genre id, or undefined for "all genres". */
  value: number | undefined;
  options: GenreSelectOption[];
  allLabel: string;
  ariaLabel?: string;
  onChange: (genreId: number | undefined) => void;
  className?: string;
};

/** Sentinel for the "all genres" choice (Base UI treats `null` as "no value"). */
const ALL = "all";

/**
 * Brand-styled genre picker. Replaces the native `<select>`, whose OS-drawn
 * popup ignores the site's dark theme.
 */
export const GenreSelect = ({
  id,
  value,
  options,
  allLabel,
  ariaLabel,
  onChange,
  className,
}: GenreSelectProps) => {
  const items = [
    { value: ALL, label: allLabel },
    ...options.map((o) => ({ value: String(o.id), label: o.label })),
  ];

  return (
    <Select
      items={items}
      value={value === undefined ? ALL : String(value)}
      onValueChange={(next) => {
        onChange(!next || next === ALL ? undefined : Number(next));
      }}
    >
      <SelectTrigger
        id={id}
        aria-label={ariaLabel}
        className={cn(
          "h-10 w-full cursor-pointer rounded-md border-[var(--color-border)]/40 bg-black/40 px-3 text-sm text-[var(--color-text-primary)]",
          "hover:border-[var(--color-brand-primary)]/50 data-[popup-open]:border-[var(--color-brand-primary)]",
          "focus-visible:border-[var(--color-brand-primary)] focus-visible:ring-[var(--color-brand-primary)]/30",
          className,
        )}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        alignItemWithTrigger={false}
        className="max-h-72 rounded-md border border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)] p-1 text-[var(--color-text-primary)] shadow-xl ring-0 [scrollbar-color:var(--color-border)_transparent] [scrollbar-width:thin]"
      >
        {items.map((item) => (
          <SelectItem
            key={item.value}
            value={item.value}
            className={cn(
              "rounded-sm px-2.5 py-2 text-sm text-[var(--color-text-primary)]/80",
              "focus:bg-[var(--color-brand-primary)]/12 focus:text-[var(--color-text-primary)]",
              "data-[selected]:font-semibold data-[selected]:text-[var(--color-brand-primary)]",
            )}
          >
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
