import Link from "next/link";

import { GameCardMetrics } from "@/components/molecules/game/GameCardMetrics";
import { MiniImageCarousel } from "@/components/molecules/media/MiniImageCarousel";
import { buttonVariants } from "@/components/ui/button-variants";
import {
  resolveGameCardMetadata,
  type GameCardMetricsCopy,
} from "@/lib/game-card-metadata";
import type { Locale } from "@/lang/locales";
import { buildGamePath } from "@/lib/game-paths";
import { pickGameGalleryArt } from "@/lib/rawg/rawg-image-url";
import { cn } from "@/lib/utils";
import type { RawgGameResult } from "@/types/rawg";

export type HubGameCardLabels = GameCardMetricsCopy & {
  viewGame: string;
  userRating: string;
  released: string;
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

export type HubGameCardProps = {
  game: RawgGameResult;
  locale: Locale;
  labels: HubGameCardLabels;
};

export const HubGameCard = ({ game, locale, labels }: HubGameCardProps) => {
  const href = buildGamePath(locale, game.slug);
  const isExternal = href.startsWith("http");
  const gallery = pickGameGalleryArt(game, "cardLarge");
  const released = formatReleased(game.released, locale);
  const metadata = resolveGameCardMetadata(game);

  const metricsCopy: GameCardMetricsCopy = {
    metacritic: labels.metacritic,
    playtimeMain: labels.playtimeMain,
    playtimeExtras: labels.playtimeExtras,
    playtimeCompletionist: labels.playtimeCompletionist,
    community: labels.community,
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-border)]/35 bg-[var(--color-surface-elevated)]/45 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-0.5 hover:border-[var(--color-brand-primary)]/35">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-overlay-dark-medium)]">
        <MiniImageCarousel
          images={gallery}
          alt={game.name}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 520px"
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
            className="cursor-pointer underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
          >
            {game.name}
          </Link>
        </h3>

        <div className="space-y-2">
          <p className="text-xs text-[var(--color-text-primary)]/80 sm:text-sm">
            <span className="sr-only">{labels.released}</span>
            {released}
          </p>
          <GameCardMetrics
            metadata={metadata}
            locale={locale}
            copy={metricsCopy}
            userRatingLabel={labels.userRating}
            variant="hub"
          />
        </div>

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
