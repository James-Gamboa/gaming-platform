import "server-only";

import {
  fetchIgdbGameBySlug,
  fetchIgdbGameScreenshots,
} from "@/lib/igdb/igdb-games";
import { fetchRawgGames } from "@/lib/rawg/rawg-fetch";
import { upgradeRawgImageUrl } from "@/lib/rawg/rawg-image-url";
import type {
  GameDetailBundle,
  RawgGameDetail,
  RawgMoviesResponse,
  RawgScreenshotsResponse,
} from "@/types/rawg-game-detail";
import type { RawgGameResult } from "@/types/rawg";

/** Resolves a game by slug or numeric id via IGDB. */
export const fetchRawgGameBySlug = async (
  slug: string,
): Promise<RawgGameDetail | null> => {
  const trimmed = slug.trim();
  if (!trimmed) {
    return null;
  }
  return fetchIgdbGameBySlug(trimmed);
};

export const fetchRawgGameScreenshots = async (
  gameId: number,
): Promise<RawgScreenshotsResponse["results"]> => {
  return fetchIgdbGameScreenshots(gameId);
};

/** Prefer IGDB YouTube videos already hydrated on the detail payload. */
export const fetchRawgGameMovies = async (
  _gameId: number,
): Promise<RawgMoviesResponse["results"]> => [];

export const fetchRawgGameAchievements = async (_gameId: number) => [];

export const fetchRawgGameAdditions = async (
  _gameId: number,
): Promise<RawgGameResult[]> => [];

export const fetchSimilarRawgGames = async (
  game: RawgGameDetail,
  pageSize = 12,
): Promise<RawgGameResult[]> => {
  const genreIds = (game.genres ?? []).map((g) => String(g.id)).join(",");

  const list = await fetchRawgGames({
    pageSize,
    ordering: "-rating",
    genres: genreIds || undefined,
    excludeAdditions: true,
    excludeParents: true,
  });

  if (!list?.results?.length) {
    return [];
  }

  return list.results.filter((item) => item.id !== game.id).slice(0, pageSize);
};

export const fetchGameDetailBundle = async (
  game: RawgGameDetail,
): Promise<GameDetailBundle> => {
  const extras = game.igdbExtras;
  const screenshotsPromise = fetchRawgGameScreenshots(game.id);
  const similarPromise =
    extras?.similar && extras.similar.length > 0
      ? Promise.resolve(extras.similar)
      : fetchSimilarRawgGames(game);

  const [screenshots, similar] = await Promise.all([
    screenshotsPromise,
    similarPromise,
  ]);

  return {
    screenshots:
      screenshots.length > 0
        ? screenshots
        : (game.short_screenshots ?? []).map((shot) => ({
            id: shot.id,
            image: shot.image,
          })),
    movies: extras?.movies ?? [],
    achievements: [],
    additions: extras?.additions ?? [],
    similar,
  };
};

export const pickGameHeroBackground = (game: RawgGameDetail): string | null => {
  const additional = upgradeRawgImageUrl(
    game.background_image_additional,
    "backdrop",
  );
  if (additional) {
    return additional;
  }
  return upgradeRawgImageUrl(game.background_image, "backdrop");
};

export const stripRawgHtml = (html: string): string =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Drop server-only hydration bags before sending props to the client. */
export const stripGameDetailClientPayload = (
  game: RawgGameDetail,
): RawgGameDetail => {
  if (!game.igdbExtras) {
    return game;
  }
  const { igdbExtras: _ignored, ...rest } = game;
  return rest;
};
