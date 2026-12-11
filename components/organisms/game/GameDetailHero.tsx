import { GameCoverImage } from "@/components/atoms/game/GameCoverImage";
import { HomeStage } from "@/components/atoms/home/HomeStage";
import { GameHeroActions } from "@/components/molecules/game/GameHeroActions";
import { GameHeroTrailer } from "@/components/molecules/game/GameHeroTrailer";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { buildExplorePath } from "@/lib/home-nav";
import type { GameDetailExperienceProps } from "@/lib/game-detail-props";
import type { StoredGameRef } from "@/lib/game-client-storage";
import type { RawgMovieItem } from "@/types/rawg-game-detail";

const TRAILER_TAB = "trailers";

const heroBreadcrumbLinkClassName =
  "cursor-pointer text-[var(--color-text-primary)]/92 underline-offset-[0.2em] hover:text-[var(--color-text-accent)] hover:underline hover:decoration-[var(--color-text-accent)] focus-visible:rounded-sm focus-visible:text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-text-primary)]";

export type GameDetailHeroProps = Pick<
  GameDetailExperienceProps,
  | "locale"
  | "game"
  | "heroBackground"
  | "genreNames"
  | "platformNames"
  | "releasedLabel"
  | "copy"
> & {
  releaseYear: string;
  primaryTrailer: RawgMovieItem | null;
  /** Live Steam concurrent players; the line is hidden when null. */
  steamPlayers?: number | null;
};

export const GameDetailHero = ({
  locale,
  game,
  heroBackground,
  genreNames,
  platformNames,
  releasedLabel,
  releaseYear,
  primaryTrailer,
  steamPlayers = null,
  copy,
}: GameDetailHeroProps) => {
  const gameRef: StoredGameRef = {
    id: game.id,
    slug: game.slug,
    name: game.name,
    cover: heroBackground,
    viewedAt: Date.now(),
  };

  const metacritic =
    typeof game.metacritic === "number" && game.metacritic > 0
      ? game.metacritic
      : null;

  return (
    <section
      aria-label={copy.a11y.hero}
      className="relative isolate min-h-[min(72vh,52rem)] w-full overflow-hidden"
    >
      {heroBackground ? (
        <GameCoverImage
          src={heroBackground}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-top scale-105"
        />
      ) : (
        <section
          className="absolute inset-0 bg-[var(--color-surface-elevated)]"
          aria-hidden
        />
      )}
      <section
        className="absolute inset-0 bg-gradient-to-t from-[var(--color-background-surface)] via-[var(--color-overlay-dark-strong)] to-[var(--color-overlay-dark-medium)] backdrop-blur-[2px]"
        aria-hidden
      />
      <section
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--color-brand-primary)_18%,transparent),transparent_55%)]"
        aria-hidden
      />

      <HomeStage className="relative z-10 flex min-h-[min(72vh,52rem)] flex-col justify-end pb-12 pt-28 sm:pb-16">
        <Breadcrumb className="mb-6">
          <BreadcrumbList
            className={[
              "text-[var(--color-text-primary)]/88",
              "[text-shadow:0_1px_2px_var(--color-overlay-dark-strong)]",
              "[&_li[data-slot=breadcrumb-separator]_svg]:text-[var(--color-text-primary)]/55",
              "[&_li[data-slot=breadcrumb-separator]_svg]:[filter:drop-shadow(0_1px_1px_var(--color-overlay-dark-strong))]",
            ].join(" ")}
          >
            <BreadcrumbItem>
              <BreadcrumbLink
                href={`/${locale}`}
                className={heroBreadcrumbLinkClassName}
              >
                {copy.breadcrumbs.home}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink
                href={buildExplorePath(locale, "top-games")}
                className={heroBreadcrumbLinkClassName}
              >
                {copy.breadcrumbs.explore}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="wrap-anywhere font-medium text-[var(--color-text-primary)] max-w-[min(100%,22rem)] sm:max-w-md lg:max-w-lg xl:max-w-xl">
                {game.name}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,28rem)] lg:items-end">
          <section className="max-w-4xl space-y-5">
            <section className="flex flex-wrap gap-2">
              {genreNames.slice(0, 4).map((genre) => (
                <Badge
                  key={genre}
                  variant="outline"
                  className="border-white/20 bg-[var(--color-surface-glass)] text-[var(--color-text-primary)] backdrop-blur-md"
                >
                  {genre}
                </Badge>
              ))}
            </section>
            <h1 className="max-w-4xl text-balance font-[family-name:var(--font-family-display)] text-4xl font-bold leading-[1.05] tracking-tight text-[var(--color-text-primary)] sm:text-5xl lg:text-6xl">
              {game.name}
            </h1>
            <section className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--color-text-primary)]/85 sm:text-base">
              <span className="whitespace-nowrap">
                {copy.hero.releaseYear}: <strong>{releaseYear}</strong>
              </span>
              <span
                className="hidden text-[var(--color-text-muted)] sm:inline"
                aria-hidden
              >
                ·
              </span>
              <span className="max-w-full break-words">{releasedLabel}</span>
              {metacritic ? (
                <span className="whitespace-nowrap rounded-md bg-[var(--color-brand-primary)]/20 px-2 py-0.5 font-semibold text-[var(--color-brand-primary)]">
                  {copy.hero.metacritic} {metacritic}
                </span>
              ) : null}
              {game.rating > 0 ? (
                <span className="whitespace-nowrap">
                  {copy.hero.userScore}{" "}
                  <strong>{game.rating.toFixed(1)}</strong>
                </span>
              ) : null}
            </section>
            {steamPlayers !== null ? (
              <p className="flex items-center gap-2 font-[family-name:var(--font-family-mono)] text-sm text-[var(--color-text-primary)]/90">
                <span
                  aria-hidden
                  className="size-2 shrink-0 rounded-full bg-[var(--color-signal)]"
                />
                {copy.hero.steamPlayersNow.replace(
                  "{count}",
                  new Intl.NumberFormat(locale).format(steamPlayers),
                )}
              </p>
            ) : null}
            <section className="flex flex-wrap gap-2">
              {platformNames.slice(0, 6).map((platform) => (
                <Badge
                  key={platform}
                  className="bg-black/40 text-[var(--color-text-primary)] backdrop-blur-sm"
                >
                  {platform}
                </Badge>
              ))}
            </section>
            <GameHeroActions
              gameRef={gameRef}
              website={game.website}
              trailerTabId={TRAILER_TAB}
              copy={copy.hero}
            />
          </section>

          <GameHeroTrailer
            movie={primaryTrailer}
            gameName={game.name}
            copy={{
              featuredTrailer: copy.hero.featuredTrailer,
              playTrailer: copy.hero.playTrailer,
              trailerUnavailable: copy.hero.trailerUnavailable,
            }}
          />
        </section>
      </HomeStage>
    </section>
  );
};
