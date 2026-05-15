import Link from "next/link";

import { MiniImageCarousel } from "@/components/molecules/media/MiniImageCarousel";
import { buttonVariants } from "@/components/ui/button-variants";
import type { Locale } from "@/lang/locales";
import { buildGamePath } from "@/lib/game-paths";
import { cn } from "@/lib/utils";
import type { RawgGameResult } from "@/types/rawg";

export type HubGameCardLabels = {
  viewGame: string;
  userRating: string;
  metacritic: string;
  released: string;
  ratingsCountTemplate: string;
};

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

export type HubGameCardProps = {
  game: RawgGameResult;
  locale: Locale;
  labels: HubGameCardLabels;
};

export const HubGameCard = ({ game, locale, labels }: HubGameCardProps) => {
  const href = buildGamePath(locale, game.slug);
  const isExternal = href.startsWith("http");
  const gallery = pickGallery(game);
  const released = formatReleased(game.released, locale);
  const userRating = game.rating > 0 ? game.rating.toFixed(1) : "—";
  const mc =
    typeof game.metacritic === "number" && game.metacritic > 0
      ? String(game.metacritic)
      : "—";
  const ratingsLabel = labels.ratingsCountTemplate.replace(
    "{count}",
    formatRatingCount(game.ratings_count, locale),
  );

  return (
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
            <dt className="sr-only">{labels.released}</dt>
            <dd>{released}</dd>
          </div>
          <div>
            <dt className="font-medium text-[var(--color-text-muted)]">
              {labels.userRating}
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
              {labels.metacritic}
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
            {labels.viewGame}
          </Link>
        </div>
      </div>
    </article>
  );
};
