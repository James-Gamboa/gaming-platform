import Link from "next/link";

import { homeStageClassName } from "@/constants/home-layout";
import { MiniImageCarousel } from "@/components/molecules/media/MiniImageCarousel";
import { cn } from "@/lib/utils";
import type { GamingNewsArticle } from "@/types/gaming-news";
import type { Locale } from "@/lang/locales";

export type HomeGamingNewsSectionCopy = {
  title: string;
  subtitle: string;
  readMore: string;
  emptyTitle: string;
  emptyBody: string;
  a11y: {
    section: string;
    list: string;
    external: string;
  };
};

export type HomeGamingNewsSectionProps = {
  locale: Locale;
  articles: GamingNewsArticle[];
  copy: HomeGamingNewsSectionCopy;
  className?: string;
};

const formatDate = (iso: string, locale: Locale) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat(locale === "es" ? "es" : "en", {
    dateStyle: "medium",
  }).format(date);
};

const articleCarouselImages = (article: GamingNewsArticle): string[] =>
  article.imageGallery?.filter((u) => u && u.length > 0) ?? [];

export const HomeGamingNewsSection = ({
  locale,
  articles,
  copy,
  className,
}: HomeGamingNewsSectionProps) => {
  return (
    <section
      id="news"
      aria-label={copy.a11y.section}
      className={cn(
        "w-full border-y border-[var(--color-border)]/25 bg-[var(--color-background-surface)]/80 py-16 sm:py-20 lg:py-24",
        className,
      )}
    >
      <div className={homeStageClassName}>
        <div className="mb-10 max-w-[51.625rem] space-y-2">
          <h2 className="font-[family-name:var(--font-family-alt)] text-[1.75rem] font-bold leading-tight text-[var(--color-text-primary)] sm:text-[1.9375rem]">
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-[var(--color-text-primary)]/90">
            {copy.subtitle}
          </p>
        </div>

        {articles.length === 0 ? (
          <div className="rounded-[20px] border border-dashed border-[var(--color-border)] bg-[var(--color-surface-glass)] px-6 py-14 text-center backdrop-blur-sm">
            <p className="text-lg font-semibold text-[var(--color-text-primary)]">
              {copy.emptyTitle}
            </p>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              {copy.emptyBody}
            </p>
          </div>
        ) : (
          <ul
            aria-label={copy.a11y.list}
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-6"
          >
            {articles.map((article) => (
              <li key={article.id}>
                <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)]/90 shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5">
                  <MiniImageCarousel
                    images={articleCarouselImages(article)}
                    alt={article.title}
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-medium uppercase tracking-wide text-[var(--color-text-accent)]">
                      {article.sourceLabel}
                    </p>
                    <h3 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug text-[var(--color-text-primary)]">
                      {article.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--color-text-primary)]/85">
                      {article.excerpt}
                    </p>
                    <p className="mt-3 text-xs text-[var(--color-text-muted)]">
                      {formatDate(article.publishedAt, locale)}
                    </p>
                    <Link
                      href={article.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${copy.a11y.external}: ${article.title}`}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-accent)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
                    >
                      {copy.readMore}
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
