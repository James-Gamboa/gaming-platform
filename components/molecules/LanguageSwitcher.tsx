"use client";

import { useMemo } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { locales, type Locale } from "@/lang/locales";
import { cn } from "@/lib/cn";

export type LanguageSwitcherLabels = {
  navAriaLabel: string;
  currentLanguagePrefix: string;
  switchLanguagePrefix: string;
};

export type LanguageSwitcherProps = {
  currentLocale: Locale;
  className?: string;
  tone?: "surface" | "inverse";
  labels?: LanguageSwitcherLabels;
};

const linkBaseClassName =
  "rounded-md px-3 py-1 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2";

const buildLocaleHref = (
  pathname: string | null,
  targetLocale: Locale,
): string => {
  if (!pathname || pathname === "/") {
    return `/${targetLocale}`;
  }

  const segments = pathname.split("/").filter(Boolean);

  if (segments.length > 0 && locales.includes(segments[0] as Locale)) {
    segments[0] = targetLocale;
    return `/${segments.join("/")}`;
  }

  return `/${targetLocale}${pathname}`;
};

const defaultLabels: LanguageSwitcherLabels = {
  navAriaLabel: "Language switcher",
  currentLanguagePrefix: "Current language",
  switchLanguagePrefix: "Switch language to",
};

export const LanguageSwitcher = ({
  currentLocale,
  className,
  tone = "surface",
  labels: labelsProp,
}: LanguageSwitcherProps) => {
  const pathname = usePathname();
  const labels = labelsProp ?? defaultLabels;

  const hrefByLocale = useMemo(() => {
    const map: Partial<Record<Locale, string>> = {};
    for (const locale of locales) {
      map[locale] = buildLocaleHref(pathname, locale);
    }
    return map as Record<Locale, string>;
  }, [pathname]);

  const inverseLinkClass = (isActive: boolean) =>
    cn(
      linkBaseClassName,
      isActive
        ? "bg-[var(--color-brand-primary)] text-[var(--color-text-inverse)] focus:ring-[var(--color-brand-primary)]"
        : "bg-transparent text-[var(--color-text-primary)] hover:bg-[var(--color-surface-glass)] focus:ring-[var(--color-text-primary)]",
    );

  const surfaceLinkClass = (isActive: boolean) =>
    cn(
      linkBaseClassName,
      isActive
        ? "bg-blue-600 text-white focus:ring-blue-500"
        : "bg-transparent text-zinc-900 hover:bg-zinc-100 focus:ring-zinc-300",
    );

  return (
    <nav
      aria-label={labels.navAriaLabel}
      className={cn("flex gap-2", className)}
    >
      {locales.map((locale) => {
        const isActive = locale === currentLocale;
        const linkClass =
          tone === "inverse"
            ? inverseLinkClass(isActive)
            : surfaceLinkClass(isActive);
        return (
          <Link
            key={locale}
            href={hrefByLocale[locale]}
            aria-current={isActive ? "true" : undefined}
            aria-label={
              isActive
                ? `${labels.currentLanguagePrefix}: ${locale}`
                : `${labels.switchLanguagePrefix}: ${locale}`
            }
            className={linkClass}
          >
            {locale.toUpperCase()}
          </Link>
        );
      })}
    </nav>
  );
};
