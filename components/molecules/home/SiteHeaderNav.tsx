"use client";

import { Suspense, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";

import { LanguageSwitcher } from "@/components/molecules/LanguageSwitcher";
import {
  PlatformSearch,
  type PlatformSearchLabels,
} from "@/components/molecules/search/PlatformSearch";
import { buttonVariants } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { isHomeNavLinkActive } from "@/lib/home-nav-active";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lang/locales";

export type SiteHeaderNavLink = {
  href: string;
  label: string;
  domId?: string;
};

export type SiteHeaderNavProps = {
  locale: Locale;
  brandLabel: string;
  brandMark?: ReactNode;
  links: SiteHeaderNavLink[];
  /** Rendered after primary links (e.g. Discover popover). */
  extraNavBlock?: ReactNode;
  /** First N links stay in the desktop bar; the rest appear under “More”. Mobile lists all `links`. */
  desktopHeadCount?: number;
  moreMenuLabel?: string;
  moreMenuAriaLabel?: string;
  /** When omitted, no contact CTA is shown in the header. */
  contactHref?: string;
  contactLabel?: string;
  a11y: {
    brandLink: string;
    contactCta?: string;
    openMenu: string;
    closeMenu: string;
    primaryNav: string;
  };
  language: {
    navAriaLabel: string;
    currentLanguagePrefix: string;
    switchLanguagePrefix: string;
  };
  search?: PlatformSearchLabels;
  className?: string;
};

export const SiteHeaderNav = ({
  locale,
  brandLabel,
  brandMark,
  links,
  desktopHeadCount,
  moreMenuLabel,
  moreMenuAriaLabel,
  contactHref,
  contactLabel,
  a11y,
  language,
  search,
  className,
  extraNavBlock,
}: SiteHeaderNavProps) => {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const deskParam = searchParams.get("desk");
  const [hash, setHash] = useState("");

  useEffect(() => {
    const syncHash = () => {
      setHash(typeof window !== "undefined" ? window.location.hash : "");
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
    };
  }, []);

  const handleNavigate = () => {
    setOpen(false);
  };

  const getPrimaryNavLinkClassName = (active: boolean) =>
    cn(
      "relative pb-1.5 text-base font-normal transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]",
      active
        ? "text-[var(--color-text-primary)] after:pointer-events-none after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[3px] after:rounded-full after:bg-[var(--color-brand-primary)]"
        : "text-[var(--color-text-primary)] hover:text-[var(--color-text-accent)]",
    );

  const headN = desktopHeadCount ?? links.length;
  const headLinks = links.slice(0, headN);
  const tailLinks = links.slice(headN);
  const moreLabel = moreMenuLabel ?? "More";

  const renderNavLink = (item: SiteHeaderNavLink, onActivate?: () => void) => {
    const active = isHomeNavLinkActive({
      href: item.href,
      locale,
      pathname,
      hash,
      exploreDesk: deskParam,
    });
    return (
      <Link
        key={item.href}
        href={item.href}
        id={item.domId}
        onClick={onActivate}
        aria-current={active ? "page" : undefined}
        className={getPrimaryNavLinkClassName(active)}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <div
      className={cn(
        "flex w-full items-center justify-between gap-4",
        className,
      )}
    >
      <Link
        href={`/${locale}`}
        aria-label={a11y.brandLink}
        className="flex min-w-0 shrink-0 items-center gap-2.5 text-[var(--color-text-primary)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
      >
        {brandMark ? (
          <span className="flex shrink-0 items-center">{brandMark}</span>
        ) : null}
        <span className="truncate font-[family-name:var(--font-family-sans)] text-lg font-extrabold leading-tight tracking-tight sm:text-[1.45rem]">
          {brandLabel}
        </span>
      </Link>

      {search ? (
        <div className="flex min-w-0 flex-1 items-center justify-end px-1 sm:px-2 lg:justify-center lg:px-4">
          <Suspense fallback={null}>
            <PlatformSearch
              locale={locale}
              labels={search}
              className="w-full max-w-md xl:max-w-xl 2xl:max-w-2xl"
            />
          </Suspense>
        </div>
      ) : null}

      <div className="hidden min-w-0 shrink-0 items-center gap-6 xl:gap-8 2xl:gap-10 lg:flex">
        <nav
          aria-label={a11y.primaryNav}
          className="flex min-w-0 items-center gap-4 xl:gap-6 2xl:gap-8"
        >
          {headLinks.map((item) => renderNavLink(item))}
          {extraNavBlock ? (
            <div className="flex shrink-0 items-center">{extraNavBlock}</div>
          ) : null}
          {tailLinks.length > 0 ? (
            <Popover open={moreOpen} onOpenChange={setMoreOpen}>
              <PopoverTrigger
                type="button"
                aria-label={moreMenuAriaLabel ?? moreLabel}
                aria-expanded={moreOpen}
                className={cn(
                  getPrimaryNavLinkClassName(false),
                  "inline-flex items-center gap-1 border-none bg-transparent p-0 font-[family-name:var(--font-family-sans)]",
                )}
              >
                {moreLabel}
                <ChevronDown
                  className="size-4 shrink-0 opacity-80"
                  aria-hidden
                />
              </PopoverTrigger>
              <PopoverContent align="end" className="w-56 p-2">
                <div className="flex flex-col gap-0.5" role="menu">
                  {tailLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => {
                        setMoreOpen(false);
                      }}
                      className="rounded-md px-3 py-2 text-sm font-medium text-popover-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          ) : null}
        </nav>
        <div className="flex shrink-0 items-center gap-3 xl:gap-4">
          <LanguageSwitcher
            currentLocale={locale}
            tone="inverse"
            labels={{
              navAriaLabel: language.navAriaLabel,
              currentLanguagePrefix: language.currentLanguagePrefix,
              switchLanguagePrefix: language.switchLanguagePrefix,
            }}
          />
          {contactHref && contactLabel ? (
            <Link
              href={contactHref}
              aria-label={a11y.contactCta ?? contactLabel}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-10 shrink-0 rounded-md border-0 bg-[var(--color-brand-primary)] px-4 text-[13px] font-normal text-[var(--color-text-primary)] shadow-none hover:bg-[var(--color-brand-accent)] focus-visible:ring-[var(--color-text-primary)] xl:px-6",
              )}
            >
              {contactLabel}
            </Link>
          ) : null}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 lg:hidden">
        <LanguageSwitcher
          currentLocale={locale}
          tone="inverse"
          labels={{
            navAriaLabel: language.navAriaLabel,
            currentLanguagePrefix: language.currentLanguagePrefix,
            switchLanguagePrefix: language.switchLanguagePrefix,
          }}
        />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label={a11y.openMenu}
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "text-[var(--color-text-primary)] hover:bg-[var(--color-surface-glass)]",
            )}
          >
            <Menu className="size-6" aria-hidden />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="border-[var(--color-border)] bg-[var(--color-background-surface)] text-[var(--color-text-primary)]"
          >
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2 text-[var(--color-text-primary)]">
                {brandMark ? (
                  <span className="flex shrink-0 items-center">
                    {brandMark}
                  </span>
                ) : null}
                <span>{brandLabel}</span>
              </SheetTitle>
            </SheetHeader>
            <nav
              aria-label={a11y.primaryNav}
              className="flex flex-col gap-2 px-4 pb-6"
            >
              {links.map((item) => {
                const active = isHomeNavLinkActive({
                  href: item.href,
                  locale,
                  pathname,
                  hash,
                  exploreDesk: deskParam,
                });
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={handleNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-md px-3 py-2 text-base transition-colors hover:bg-[var(--color-surface-glass)]",
                      getPrimaryNavLinkClassName(active),
                      "after:bottom-1",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              {extraNavBlock ? (
                <div className="border-t border-[var(--color-border)]/30 pt-3">
                  {extraNavBlock}
                </div>
              ) : null}
              {contactHref && contactLabel ? (
                <Link
                  href={contactHref}
                  onClick={handleNavigate}
                  aria-label={a11y.contactCta ?? contactLabel}
                  className={cn(
                    buttonVariants({ variant: "default", size: "default" }),
                    "mt-2 justify-center rounded-md border-0 bg-[var(--color-brand-primary)] text-[13px] text-[var(--color-text-primary)] hover:bg-[var(--color-brand-accent)]",
                  )}
                >
                  {contactLabel}
                </Link>
              ) : null}
            </nav>
            <p className="sr-only">{a11y.closeMenu}</p>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};
