import Link from "next/link";

import { HomeStage } from "@/components/atoms/home/HomeStage";
import { MiniImageCarousel } from "@/components/molecules/media/MiniImageCarousel";
import { buttonVariants } from "@/components/ui/button-variants";
import type { getMessages } from "@/lang/getMessages";
import type { Locale } from "@/lang/locales";
import { buildGamePath } from "@/lib/game-paths";
import { sortGamesByHybridDiscoveryScore } from "@/lib/ranking/hybrid-discovery-score";
import { getHubRawgGamesQuery } from "@/lib/rawg/hub-rawg-queries";
import { fetchRawgGames, hasRawgCredentials } from "@/lib/rawg/rawg-fetch";
import { sliceMetacriticRankedGames } from "@/lib/rawg/top-games-metrics";
import { cn } from "@/lib/utils";
import type { HubDeskSlug } from "@/types/hub-desk";
import type { RawgGameResult } from "@/types/rawg";

const pickGallery = (game: RawgGameResult): string[] => {
  const urls: string[] = [];
  if (game.background_image && game.background_image.length > 0) {
    urls.push(game.background_image);
  }
  for (const shot of game.short_screenshots ?? []) {
    if (shot?.image && shot.image.length > 0) {
      urls.push(shot.image);
    }
  }
  return [...new Set(urls)];
};

const formatReleased = (iso: string | null, locale: Locale): string => {
  if (!iso) {
    return "—";
  }
  try {
    return new Intl.DateTimeFormat(locale === "es" ? "es" : "en", {
      dateStyle: "medium",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
};

const formatRatingCount = (count: number, locale: Locale): string => {
  const fmt = new Intl.NumberFormat(locale === "es" ? "es" : "en", {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  return fmt.format(count);
};

export type HubGamesFeedProps = {
  slug: HubDeskSlug;
  locale: Locale;
  messages: Awaited<ReturnType<typeof getMessages>>;
};

export const HubGamesFeed = async ({
  slug,
  locale,
  messages,
}: HubGamesFeedProps) => {
  const common = messages.hubCommon;
  const hub = messages.hub[slug];

  if (!hasRawgCredentials()) {
    return (
      <HomeStage>
        <div
          role="status"
          className="rounded-2xl border border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)]/50 p-8 text-center"
        >
          <p className="text-lg font-semibold text-[var(--color-text-primary)]">
            {common.missingKeyTitle}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-primary)]/80">
            {common.missingKeyBody}
          </p>
        </div>
      </HomeStage>
    );
  }

  const query = getHubRawgGamesQuery(slug);
  const payload = await fetchRawgGames(query);

  if (!payload) {
    return (
      <HomeStage>
        <div
          role="alert"
          className="rounded-2xl border border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)]/50 p-8 text-center"
        >
          <p className="text-lg font-semibold text-[var(--color-text-primary)]">
            {common.errorTitle}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-primary)]/80">
            {common.errorBody}
          </p>
        </div>
      </HomeStage>
    );
  }

  let results = payload.results ?? [];
  if (slug === "topGames") {
    const pool = sliceMetacriticRankedGames(results, 48);
    results = sortGamesByHybridDiscoveryScore(pool).slice(0, 24);
  }

  if (results.length === 0) {
    return (
      <HomeStage>
        <div className="space-y-4">
          <header className="max-w-3xl space-y-2">
            <h2 className="font-[family-name:var(--font-family-sans)] text-2xl font-bold text-[var(--color-text-primary)] sm:text-3xl">
              {hub.feedTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--color-text-primary)]/85 sm:text-base">
              {hub.feedSubtitle}
            </p>
          </header>
          <div
            role="status"
            className="rounded-2xl border border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)]/50 p-8 text-center"
          >
            <p className="text-lg font-semibold text-[var(--color-text-primary)]">
              {common.emptyTitle}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-primary)]/80">
              {common.emptyBody}
            </p>
          </div>
        </div>
      </HomeStage>
    );
  }

  return (
    <HomeStage>
      <div className="space-y-8">
        <header className="max-w-3xl space-y-2">
          <h2 className="font-[family-name:var(--font-family-sans)] text-2xl font-bold text-[var(--color-text-primary)] sm:text-3xl">
            {hub.feedTitle}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text-primary)]/85 sm:text-base">
            {hub.feedSubtitle}
          </p>
          <p className="text-xs text-[var(--color-text-muted)]">
            {common.dataAttribution}
          </p>
        </header>

        <ul
          aria-label={common.a11y.gameList}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {results.map((game) => {
            const href = buildGamePath(locale, game.slug);
            const isExternal = href.startsWith("http");
            const gallery = pickGallery(game);
            const released = formatReleased(game.released, locale);
            const userRating = game.rating > 0 ? game.rating.toFixed(1) : "—";
            const mc =
              typeof game.metacritic === "number" && game.metacritic > 0
                ? String(game.metacritic)
                : "—";
            const ratingsLabel = common.ratingsCount.replace(
              "{count}",
              formatRatingCount(game.ratings_count, locale),
            );

            return (
              <li key={game.id} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-border)]/35 bg-[var(--color-surface-elevated)]/45 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-0.5 hover:border-[var(--color-brand-primary)]/35">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-overlay-dark-medium)]">
                    <MiniImageCarousel
                      images={gallery}
                      alt={game.name}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80"
                      aria-hidden
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-3 p-4">
                    <h3 className="line-clamp-2 text-base font-semibold leading-snug text-[var(--color-text-primary)]">
                      <Link
                        href={href}
                        {...(isExternal
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
                      >
                        {game.name}
                      </Link>
                    </h3>

                    <dl className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs text-[var(--color-text-primary)]/80 sm:text-sm">
                      <div className="col-span-2">
                        <dt className="sr-only">{common.released}</dt>
                        <dd>{released}</dd>
                      </div>
                      <div>
                        <dt className="font-medium text-[var(--color-text-muted)]">
                          {common.userRating}
                        </dt>
                        <dd>
                          {userRating}{" "}
                          <span className="text-[var(--color-text-muted)]">
                            ({ratingsLabel})
                          </span>
                        </dd>
                      </div>
                      <div>
                        <dt className="font-medium text-[var(--color-text-muted)]">
                          {common.metacritic}
                        </dt>
                        <dd>{mc}</dd>
                      </div>
                    </dl>

                    <div className="mt-auto pt-1">
                      <Link
                        href={href}
                        {...(isExternal
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                          "w-full rounded-full border-[var(--color-border)]/60 text-[var(--color-text-primary)] hover:bg-[var(--color-brand-primary)]/10",
                        )}
                      >
                        {common.viewGame}
                      </Link>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </HomeStage>
  );
};
