import "server-only";

import { fetchRawgGames } from "@/lib/rawg/rawg-fetch";
import { upgradeRawgImageUrl } from "@/lib/rawg/rawg-image-url";
import type {
  GameDetailBundle,
  RawgAchievementsResponse,
  RawgAdditionsResponse,
  RawgGameDetail,
  RawgMoviesResponse,
  RawgScreenshotsResponse,
} from "@/types/rawg-game-detail";
import type { RawgGameResult } from "@/types/rawg";

const RAWG_BASE = "https://api.rawg.io/api";
const RAWG_REVALIDATE_SECONDS = 900;

const getRawgApiKey = (): string | undefined => {
  const key = process.env.RAWG_API_KEY;
  if (!key || key.trim().length === 0) {
    return undefined;
  }
  return key.trim();
};

const rawgFetch = async <T>(path: string): Promise<T | null> => {
  const key = getRawgApiKey();
  if (!key) {
    return null;
  }
  const url = new URL(`${RAWG_BASE}${path}`);
  url.searchParams.set("key", key);

  try {
    const res = await fetch(url.toString(), {
      next: { revalidate: RAWG_REVALIDATE_SECONDS },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      return null;
    }
    return (await res.json()) as T;
  } catch {
    return null;
  }
};

/** Resolves a game by RAWG slug or numeric id. */
export const fetchRawgGameBySlug = async (
  slug: string,
): Promise<RawgGameDetail | null> => {
  const trimmed = slug.trim();
  if (!trimmed) {
    return null;
  }
  return rawgFetch<RawgGameDetail>(`/games/${encodeURIComponent(trimmed)}`);
};

export const fetchRawgGameScreenshots = async (
  gameId: number,
): Promise<RawgScreenshotsResponse["results"]> => {
  const data = await rawgFetch<RawgScreenshotsResponse>(
    `/games/${gameId}/screenshots`,
  );
  return data?.results ?? [];
};

export const fetchRawgGameMovies = async (
  gameId: number,
): Promise<RawgMoviesResponse["results"]> => {
  const data = await rawgFetch<RawgMoviesResponse>(`/games/${gameId}/movies`);
  return data?.results ?? [];
};

export const fetchRawgGameAchievements = async (
  gameId: number,
): Promise<RawgAchievementsResponse["results"]> => {
  const data = await rawgFetch<RawgAchievementsResponse>(
    `/games/${gameId}/achievements`,
  );
  return data?.results ?? [];
};

export const fetchRawgGameAdditions = async (
  gameId: number,
): Promise<RawgGameResult[]> => {
  const data = await rawgFetch<RawgAdditionsResponse>(
    `/games/${gameId}/additions`,
  );
  return data?.results ?? [];
};

export const fetchSimilarRawgGames = async (
  game: RawgGameDetail,
  pageSize = 12,
): Promise<RawgGameResult[]> => {
  const genreIds = (game.genres ?? []).map((g) => String(g.id)).join(",");
  const tagIds = (game.tags ?? [])
    .slice(0, 2)
    .map((t) => String(t.id))
    .join(",");

  const list = await fetchRawgGames({
    pageSize,
    ordering: "-rating",
    genres: genreIds || undefined,
    tags: !genreIds && tagIds ? tagIds : undefined,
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
  const [screenshots, movies, achievements, additions, similar] =
    await Promise.all([
      fetchRawgGameScreenshots(game.id),
      fetchRawgGameMovies(game.id),
      fetchRawgGameAchievements(game.id),
      fetchRawgGameAdditions(game.id),
      fetchSimilarRawgGames(game),
    ]);

  return {
    screenshots,
    movies,
    achievements,
    additions,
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
