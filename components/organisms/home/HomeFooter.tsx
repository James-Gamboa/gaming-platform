import type { ReactNode } from "react";
import Link from "next/link";

import { SocialIconFacebook } from "@/components/atoms/svg/SocialIconFacebook";
import { SocialIconInstagram } from "@/components/atoms/svg/SocialIconInstagram";
import { SocialIconLinkedin } from "@/components/atoms/svg/SocialIconLinkedin";
import { SocialIconTwitter } from "@/components/atoms/svg/SocialIconTwitter";
import { HomeStage } from "@/components/atoms/home/HomeStage";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lang/locales";

export type HomeFooterLink = {
  label: string;
  href: string;
};

export type HomeFooterProps = {
  locale: Locale;
  brandName: string;
  brandMark?: ReactNode;
  copy: {
    linksColumnTitle: string;
    aboutBody: string;
    midBody: string;
    contactTitle: string;
    contactBody: string;
    phone: string;
    brandHandle: string;
    links: HomeFooterLink[];
    copyright: string;
    a11y: {
      socialNav: string;
      socialFacebook: string;
      socialInstagram: string;
      socialTwitter: string;
      socialLinkedin: string;
      phone: string;
    };
  };
  className?: string;
};

const resolveFooterHref = (locale: Locale, href: string) => {
  if (href.startsWith("#")) {
    return `/${locale}${href}`;
  }

  if (href.startsWith("/") && !href.startsWith(`/${locale}/`)) {
    return `/${locale}${href}`;
  }

  return href;
};

export const HomeFooter = ({
  locale,
  brandName,
  copy,
  brandMark,
  className,
}: HomeFooterProps) => {
  const social = [
    {
      Icon: SocialIconFacebook,
      label: copy.a11y.socialFacebook,
      href: "https://www.facebook.com/",
    },
    {
      Icon: SocialIconInstagram,
      label: copy.a11y.socialInstagram,
      href: "https://www.instagram.com/",
    },
    {
      Icon: SocialIconTwitter,
      label: copy.a11y.socialTwitter,
      href: "https://twitter.com/",
    },
    {
      Icon: SocialIconLinkedin,
      label: copy.a11y.socialLinkedin,
      href: "https://www.linkedin.com/",
    },
  ] as const;

  return (
    <footer
      className={cn(
        "w-full bg-[var(--color-surface-footer)] text-[var(--color-text-primary)]",
        className,
      )}
    >
      <HomeStage>
        <div className="space-y-12 py-16 sm:py-20">
          <div className="grid w-full gap-12 lg:grid-cols-4 lg:gap-8 xl:gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                {brandMark ? (
                  <span className="flex shrink-0 items-center text-[var(--color-brand-primary)]">
                    {brandMark}
                  </span>
                ) : null}
                <p className="text-2xl font-extrabold tracking-tight text-[var(--color-text-primary)]">
                  {brandName}
                </p>
              </div>
              <p className="text-base leading-relaxed text-[var(--color-text-primary)]">
                {copy.aboutBody}
              </p>
              <p className="text-base text-[var(--color-text-primary)]">
                {copy.brandHandle}
              </p>
            </div>
            <div className="space-y-4">
              <h2 className="text-[1.0625rem] font-medium text-[var(--color-text-primary)]">
                {copy.linksColumnTitle}
              </h2>
              <ul className="flex flex-col gap-2 text-base leading-relaxed">
                {copy.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={resolveFooterHref(locale, item.href)}
                      className="text-[var(--color-text-primary)] underline-offset-4 transition-colors hover:text-[var(--color-text-accent)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div id="contact" className="space-y-4">
              <h2 className="text-[1.0625rem] font-medium text-[var(--color-text-primary)]">
                {copy.contactTitle}
              </h2>
              <p className="text-base leading-relaxed text-[var(--color-text-primary)]">
                {copy.contactBody}
              </p>
              <p className="text-base leading-relaxed text-[var(--color-text-primary)]">
                {copy.midBody}
              </p>
              <p className="text-base">
                <a
                  href={`tel:${copy.phone.replace(/\s+/g, "")}`}
                  aria-label={copy.a11y.phone}
                  className="text-[var(--color-text-primary)] underline-offset-4 transition-colors hover:text-[var(--color-text-accent)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
                >
                  {copy.phone}
                </a>
              </p>
            </div>
            <nav
              aria-label={copy.a11y.socialNav}
              className="flex flex-row flex-wrap items-center gap-3 lg:flex-col lg:items-end lg:justify-start"
            >
              {social.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="flex size-10 items-center justify-center rounded-full bg-[var(--color-text-primary)] text-[var(--color-text-inverse)] shadow-[var(--shadow-card)] transition-transform hover:-translate-y-0.5 hover:bg-[var(--color-brand-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-text-primary)]"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </nav>
          </div>
          <div className="border-t border-[var(--color-border)] pt-8 text-center">
            <p className="text-[0.8125rem] leading-[190.6%] text-[var(--color-text-primary)]">
              {copy.copyright}
            </p>
          </div>
        </div>
      </HomeStage>
    </footer>
  );
};
