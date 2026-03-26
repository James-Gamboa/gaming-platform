"use client";

import React, { useMemo } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { locales, type Locale } from "@/lang/locales";
import { cn } from "@/lib/cn";

export type LanguageSwitcherProps = {
  currentLocale: Locale;
  className?: string;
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

export const LanguageSwitcher = ({
  currentLocale,
  className,
}: LanguageSwitcherProps) => {
  const pathname = usePathname();

  const hrefByLocale = useMemo(() => {
    const map: Partial<Record<Locale, string>> = {};
    for (const locale of locales) {
      map[locale] = buildLocaleHref(pathname, locale);
    }
    return map as Record<Locale, string>;
  }, [pathname]);

  return (
    <nav aria-label="Language switcher" className={cn("flex gap-2", className)}>
      {locales.map((locale) => {
        const isActive = locale === currentLocale;
        return (
          <Link
            key={locale}
            href={hrefByLocale[locale]}
            aria-current={isActive ? "true" : undefined}
            aria-label={
              isActive
                ? `Current language: ${locale}`
                : `Switch language to: ${locale}`
            }
            className={cn(
              linkBaseClassName,
              isActive
                ? "bg-blue-600 text-white focus:ring-blue-500"
                : "bg-transparent text-zinc-900 hover:bg-zinc-100 focus:ring-zinc-300",
            )}
          >
            {locale.toUpperCase()}
          </Link>
        );
      })}
    </nav>
  );
};
