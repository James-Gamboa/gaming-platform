import Link from "next/link";

import { GameCoverImage } from "@/components/atoms/game/GameCoverImage";
import { JamesplayMark } from "@/components/atoms/svg/JamesplayMark";
import { HomeStage } from "@/components/atoms/home/HomeStage";
import { MiniImageCarousel } from "@/components/molecules/media/MiniImageCarousel";
import { HomeFooter } from "@/components/organisms/home/HomeFooter";
import { HomeHeader } from "@/components/organisms/home/HomeHeader";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import { Input } from "@/components/ui/input";
import { buildNewsPath } from "@/lib/home-nav";
import { getArticleImageGalleryUrls } from "@/lib/gaming-news-images";
import { cn } from "@/lib/utils";
import type { GamingNewsArticle } from "@/types/gaming-news";
import type { Locale } from "@/lang/locales";
import type { getMessages } from "@/lang/getMessages";

export type NewsRailGame = {
  id: string;
  title: string;
  coverSrc: string;
  href: string;
};

export type NewsPageTemplateProps = {
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
  featured: GamingNewsArticle | null;
  articles: GamingNewsArticle[];
  railGames: NewsRailGame[];
  query: string;
  category: "all" | "updates" | "community";
  page: number;
  totalPages: number;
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

const buildNewsQueryString = (params: Record<string, string | undefined>) => {
  const usp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v && v.length > 0) {
      usp.set(k, v);
    }
  });
  const s = usp.toString();
  return s.length > 0 ? `?${s}` : "";
};

export const NewsPageTemplate = ({
  locale,
  messages,
  featured,
  articles,
  railGames,
  query,
  category,
  page,
  totalPages,
}: NewsPageTemplateProps) => {
  const { news, common, home } = messages;
  const brandMark = <JamesplayMark />;
  const base = buildNewsPath(locale);

  const featuredImages = featured
    ? (() => {
        const urls = getArticleImageGalleryUrls(featured);
        if (urls.length > 0) {
          return urls;
        }
        return railGames[0] ? [railGames[0].coverSrc] : [];
      })()
    : [];

  const chip = (key: "all" | "updates" | "community", label: string) => {
    const nextQs = buildNewsQueryString({
      q: query || undefined,
      category: key === "all" ? undefined : key,
      page: undefined,
    });
    const active = category === key;
    return (
      <Link
        href={`${base}${nextQs}`}
        aria-current={active ? "true" : undefined}
        className={cn(
          "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]",
          active
            ? "border-[var(--color-brand-primary)] bg-[var(--color-brand-primary)]/15 text-[var(--color-text-primary)]"
            : "border-[var(--color-border)]/50 text-[var(--color-text-primary)]/85 hover:border-[var(--color-brand-primary)]/60 hover:text-[var(--color-text-accent)]",
        )}
      >
        {label}
      </Link>
    );
  };

  const prevHref =
    page > 1
      ? `${base}${buildNewsQueryString({
          q: query || undefined,
          category: category === "all" ? undefined : category,
          page: String(page - 1),
        })}`
      : undefined;
  const nextHref =
    page < totalPages
      ? `${base}${buildNewsQueryString({
          q: query || undefined,
          category: category === "all" ? undefined : category,
          page: String(page + 1),
        })}`
      : undefined;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[var(--color-background-surface)] text-[var(--color-text-primary)]">
      <HomeHeader locale={locale} messages={messages} brandMark={brandMark} />
      <main className="w-full">
        <section className="relative w-full overflow-hidden border-b border-[var(--color-border)]/30 bg-[image:var(--gradient-hero-cinematic)] py-14 sm:py-20">
          <div
            className="pointer-events-none absolute inset-0 bg-[image:var(--gradient-section-fade)] opacity-50"
            aria-hidden
          />
          <HomeStage className="relative">
            <div className="flex w-full flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-data-accent)]">
                  {news.hubEyebrow}
                </p>
                <h1 className="font-[family-name:var(--font-family-display)] text-[2.25rem] font-bold leading-[1.05] sm:text-[2.75rem]">
                  {news.pageTitle}
                </h1>
              </div>
              <form
                action={base}
                method="get"
                role="search"
                aria-label={news.a11y.search}
                className="flex w-full max-w-xl flex-col gap-2 sm:flex-row sm:items-center"
              >
                {category !== "all" ? (
                  <input type="hidden" name="category" value={category} />
                ) : null}
                <Input
                  name="q"
                  defaultValue={query}
                  placeholder={news.searchPlaceholder}
                  className="h-11 border-[var(--color-border)]/60 bg-[var(--color-surface-glass)] text-[var(--color-text-primary)]"
                />
                <Button
                  type="submit"
                  className="h-11 shrink-0 bg-[var(--color-brand-primary)] text-[var(--color-text-inverse)]"
                >
                  {news.searchSubmit}
                </Button>
              </form>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {chip("all", news.categories.all)}
              {chip("updates", news.categories.updates)}
              {chip("community", news.categories.community)}
            </div>
          </HomeStage>
        </section>

        {featured ? (
          <section
            aria-label={news.a11y.featured}
            className="w-full py-12 sm:py-16"
          >
            <HomeStage>
              <article className="grid gap-8 overflow-hidden rounded-[var(--radius-editorial)] border border-[var(--color-border)]/40 bg-[image:var(--gradient-section-atmosphere)] shadow-[var(--shadow-elevated)] lg:grid-cols-[1.15fr_0.85fr]">
                <div className="relative min-h-[280px] w-full overflow-hidden bg-[var(--color-background-surface)]">
                  <div className="relative z-20 min-h-[280px] w-full">
                    <MiniImageCarousel
                      images={featuredImages}
                      alt={featured.title}
                      aspectClassName="min-h-[280px] aspect-[16/10]"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div
                    className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                    aria-hidden
                  />
                  <div className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-8">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-accent)]">
                      {news.featuredEyebrow}
                    </p>
                    <h2 className="mt-2 text-2xl font-bold leading-tight text-[var(--color-text-primary)] sm:text-3xl">
                      {featured.title}
                    </h2>
                    <p className="mt-2 text-sm text-[var(--color-text-primary)]/80">
                      {formatDate(featured.publishedAt, locale)}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-4 p-6 sm:p-8">
                  <p className="text-sm uppercase tracking-wide text-[var(--color-text-muted)]">
                    {featured.sourceLabel}
                  </p>
                  <p className="text-base leading-relaxed text-[var(--color-text-primary)]/90">
                    {featured.excerpt}
                  </p>
                  <Link
                    href={featured.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex w-fit items-center justify-center rounded-full bg-[image:var(--gradient-cta)] px-6 py-3 text-sm font-semibold text-[var(--color-text-inverse)] shadow-[var(--shadow-card)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-text-primary)]"
                  >
                    {news.featuredRead}
                  </Link>
                </div>
              </article>
            </HomeStage>
          </section>
        ) : null}

        <section
          aria-label={news.railTitle}
          className="w-full border-b border-[var(--color-border)]/25 py-10"
        >
          <HomeStage>
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
                {news.railTitle}
              </h2>
              <Link
                href={`/${locale}#new-releases`}
                className="text-sm font-medium text-[var(--color-text-accent)] underline-offset-4 hover:underline"
              >
                {home.nav.news}
              </Link>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {railGames.map((game) => (
                <Link
                  key={game.id}
                  href={game.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative h-44 w-36 shrink-0 overflow-hidden rounded-[16px] border border-[var(--color-border)]/40 shadow-[var(--shadow-card)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
                >
                  <GameCoverImage
                    src={game.coverSrc}
                    alt={game.title}
                    fill
                    className="transition-transform group-hover:scale-105"
                    sizes="144px"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"
                    aria-hidden
                  />
                  <p className="absolute inset-x-0 bottom-0 line-clamp-2 p-2 text-xs font-semibold text-[var(--color-text-primary)]">
                    {game.title}
                  </p>
                </Link>
              ))}
            </div>
          </HomeStage>
        </section>

        <section
          aria-label={news.gridSection}
          className="w-full py-12 sm:py-16"
        >
          <HomeStage>
            <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
                {news.gridSection}
              </h2>
              <p className="text-sm text-[var(--color-text-muted)]">
                {news.latestGames}
              </p>
            </div>

            {articles.length === 0 ? (
              <div className="rounded-[20px] border border-dashed border-[var(--color-border)] bg-[var(--color-surface-glass)] px-6 py-14 text-center">
                <p className="text-lg font-semibold text-[var(--color-text-primary)]">
                  {news.emptyTitle}
                </p>
                <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                  {news.emptyBody}
                </p>
              </div>
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-6">
                {articles.map((article) => (
                  <li key={article.id}>
                    <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)]/90 shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5">
                      <MiniImageCarousel
                        images={getArticleImageGalleryUrls(article)}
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
                          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-accent)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
                        >
                          {home.gamingNews.readMore}
                        </Link>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            )}

            {totalPages > 1 ? (
              <nav
                aria-label={news.a11y.pagination}
                className="mt-10 flex items-center justify-center gap-4"
              >
                {prevHref ? (
                  <Link
                    href={prevHref}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "default" }),
                      "inline-flex h-10 items-center px-4",
                    )}
                  >
                    {news.paginationPrev}
                  </Link>
                ) : (
                  <span
                    className={cn(
                      buttonVariants({ variant: "outline", size: "default" }),
                      "pointer-events-none inline-flex h-10 items-center px-4 opacity-50",
                    )}
                  >
                    {news.paginationPrev}
                  </span>
                )}
                <p className="text-sm text-[var(--color-text-muted)]">
                  {page} / {totalPages}
                </p>
                {nextHref ? (
                  <Link
                    href={nextHref}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "default" }),
                      "inline-flex h-10 items-center px-4",
                    )}
                  >
                    {news.paginationNext}
                  </Link>
                ) : (
                  <span
                    className={cn(
                      buttonVariants({ variant: "outline", size: "default" }),
                      "pointer-events-none inline-flex h-10 items-center px-4 opacity-50",
                    )}
                  >
                    {news.paginationNext}
                  </span>
                )}
              </nav>
            ) : null}
          </HomeStage>
        </section>
      </main>
      <HomeFooter
        locale={locale}
        brandName={common.appName}
        brandMark={brandMark}
        copy={{
          linksColumnTitle: home.footer.linksColumnTitle,
          siteSummary: home.footer.siteSummary,
          sourcesColumnTitle: home.footer.sourcesColumnTitle,
          sourcesBody: home.footer.sourcesBody,
          links: home.footer.links,
          copyright: home.footer.copyright,
          motion: common.motion,
          a11y: home.footer.a11y,
        }}
      />
    </div>
  );
};
