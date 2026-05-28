import "server-only";

import {
  catalogAdultFilterDisabled,
  filterNonAdultCatalogGames,
  isAdultOrientedCatalogEntry,
} from "@/lib/rawg/catalog-content-policy";
import {
  bestFuzzyMatchScore,
  gameSearchLabel,
  rankByFuzzyMatch,
  rankGamesForSearch,
  scoreFuzzyMatch,
} from "@/lib/search/fuzzy-rank";
import {
  normalizeSearchQuery,
  prioritizeSearchQueryVariants,
  toRawgSearchParam,
  toSearchSlugCandidate,
} from "@/lib/search/normalize-search-query";
import { getGamePopularityScore } from "@/lib/search/search-popularity";
import { fetchRawgGames, hasRawgCredentials } from "@/lib/rawg/rawg-fetch";
import { fetchRawgGameBySlug } from "@/lib/rawg/rawg-game-api";
import { pickGameCoverArt } from "@/lib/rawg/rawg-image-url";
import type {
  PlatformSearchDeveloperResult,
  PlatformSearchFranchiseResult,
  PlatformSearchGameResult,
  PlatformSearchGenreResult,
  PlatformSearchResponse,
  PlatformSearchResult,
} from "@/types/platform-search";
import type { RawgGameDetail } from "@/types/rawg-game-detail";
import type { RawgGameResult } from "@/types/rawg";

const RAWG_BASE = "https://api.rawg.io/api";
const SEARCH_REVALIDATE_SECONDS = 300;
const GAMES_FETCH_SIZE = 48;
const NAMED_LIST_FETCH_SIZE = 12;
const PRIMARY_VARIANT_BATCH = 3;
const STRONG_FUZZY_MATCH_SCORE = 520;

type RawgNamedListItem = {
  id: number;
  name: string;
  slug: string;
  games_count?: number;
  image_background?: string | null;
};

type RawgListEnvelope<T> = {
  results: T[];
};

const getRawgApiKey = (): string | undefined => {
  const key = process.env.RAWG_API_KEY;
  if (!key || key.trim().length === 0) {
    return undefined;
  }
  return key.trim();
};

const fetchRawgSearchList = async <T>(
  path: string,
  query: string,
  pageSize: number,
): Promise<T[]> => {
  const key = getRawgApiKey();
  if (!key) {
    return [];
  }

  const url = new URL(`${RAWG_BASE}${path}`);
  url.searchParams.set("key", key);
  url.searchParams.set("search", toRawgSearchParam(query));
  url.searchParams.set("page_size", String(pageSize));

  try {
    const res = await fetch(url.toString(), {
      next: { revalidate: SEARCH_REVALIDATE_SECONDS },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      return [];
    }
    const data = (await res.json()) as RawgListEnvelope<T>;
    return data.results ?? [];
  } catch {
    return [];
  }
};

const sanitizeGameBatch = (batch: RawgGameResult[]): RawgGameResult[] => {
  if (catalogAdultFilterDisabled()) {
    return batch;
  }
  return filterNonAdultCatalogGames(batch);
};

/**
 * RAWG search — no `ordering` param so relevance is preserved (ordering=-rating
 * was burying exact title matches like Starfield behind unrelated high-rated hits).
 */
const fetchGamesForVariant = async (
  variant: string,
): Promise<RawgGameResult[]> => {
  const search = toRawgSearchParam(variant);
  const payload = await fetchRawgGames({
    pageSize: GAMES_FETCH_SIZE,
    search,
    excludeAdditions: true,
    excludeParents: true,
  });
  return sanitizeGameBatch(payload?.results ?? []);
};

const mergeGamesById = (
  target: Map<number, RawgGameResult>,
  batch: RawgGameResult[],
): void => {
  for (const game of batch) {
    target.set(game.id, game);
  }
};

const detailToSearchGame = (detail: RawgGameDetail): RawgGameResult => ({
  id: detail.id,
  slug: detail.slug,
  name: detail.name,
  released: detail.released,
  background_image: detail.background_image,
  short_screenshots: detail.short_screenshots,
  rating: detail.rating,
  ratings_count: detail.ratings_count,
  metacritic: detail.metacritic,
  genres: detail.genres,
  tags: detail.tags,
  esrb_rating: detail.esrb_rating,
  added: detail.added,
  playtime: detail.playtime,
});

const fetchSlugFallbackGame = async (
  query: string,
): Promise<RawgGameResult | null> => {
  const slug = toSearchSlugCandidate(query);
  if (!slug) {
    return null;
  }

  const detail = await fetchRawgGameBySlug(slug);
  if (!detail) {
    return null;
  }

  if (!catalogAdultFilterDisabled() && isAdultOrientedCatalogEntry(detail)) {
    return null;
  }

  const label = gameSearchLabel(detail.name, detail.slug);
  if (scoreFuzzyMatch(label, query) <= 0) {
    return null;
  }

  return detailToSearchGame(detail);
};

const fetchGameCandidates = async (
  query: string,
  variants: string[],
): Promise<RawgGameResult[]> => {
  const gamesById = new Map<number, RawgGameResult>();

  const primaryVariants = variants.slice(0, PRIMARY_VARIANT_BATCH);
  const primaryPayloads = await Promise.all(
    primaryVariants.map((variant) => fetchGamesForVariant(variant)),
  );
  for (const batch of primaryPayloads) {
    mergeGamesById(gamesById, batch);
  }

  let games = [...gamesById.values()];
  let bestScore = bestFuzzyMatchScore(games, query);

  if (
    bestScore < STRONG_FUZZY_MATCH_SCORE &&
    variants.length > PRIMARY_VARIANT_BATCH
  ) {
    const secondaryVariants = variants.slice(PRIMARY_VARIANT_BATCH);
    const secondaryPayloads = await Promise.all(
      secondaryVariants.map((variant) => fetchGamesForVariant(variant)),
    );
    for (const batch of secondaryPayloads) {
      mergeGamesById(gamesById, batch);
    }
    games = [...gamesById.values()];
    bestScore = bestFuzzyMatchScore(games, query);
  }

  if (games.length === 0 || bestScore < STRONG_FUZZY_MATCH_SCORE) {
    const slugGame = await fetchSlugFallbackGame(query);
    if (slugGame) {
      gamesById.set(slugGame.id, slugGame);
    }
  }

  return rankGamesForSearch(
    [...gamesById.values()],
    query,
    getGamePopularityScore,
  );
};

const mergeNamedResults = <T extends { id: number }>(batches: T[][]): T[] => {
  const byId = new Map<number, T>();
  for (const batch of batches) {
    for (const item of batch) {
      byId.set(item.id, item);
    }
  }
  return [...byId.values()];
};

const mapGameResult = (game: RawgGameResult): PlatformSearchGameResult => ({
  type: "game",
  id: game.id,
  slug: game.slug,
  title: game.name,
  released: game.released,
  metacritic: game.metacritic ?? null,
  rating: game.rating,
  genres: (game.genres ?? []).map((g) => g.name).slice(0, 3),
  imageUrl: pickGameCoverArt(game, "card"),
});

const mapGenreResult = (
  genre: RawgNamedListItem,
): PlatformSearchGenreResult => ({
  type: "genre",
  id: genre.id,
  slug: genre.slug,
  name: genre.name,
  gamesCount: genre.games_count ?? 0,
  imageUrl: genre.image_background ?? null,
});

const mapDeveloperResult = (
  dev: RawgNamedListItem,
): PlatformSearchDeveloperResult => ({
  type: "developer",
  id: dev.id,
  slug: dev.slug,
  name: dev.name,
  gamesCount: dev.games_count ?? 0,
  imageUrl: dev.image_background ?? null,
});

const mapFranchiseResult = (
  collection: RawgNamedListItem,
): PlatformSearchFranchiseResult => ({
  type: "franchise",
  id: collection.id,
  slug: collection.slug,
  name: collection.name,
  gamesCount: collection.games_count ?? 0,
  imageUrl: collection.image_background ?? null,
});

const fetchNamedMatches = async (
  path: string,
  variants: string[],
): Promise<RawgNamedListItem[]> => {
  const searchVariants = variants.slice(0, PRIMARY_VARIANT_BATCH);
  const batches = await Promise.all(
    searchVariants.map((variant) =>
      fetchRawgSearchList<RawgNamedListItem>(
        path,
        variant,
        NAMED_LIST_FETCH_SIZE,
      ),
    ),
  );
  return mergeNamedResults(batches);
};

export const searchPlatformCatalog = async (
  rawQuery: string,
): Promise<PlatformSearchResponse> => {
  const query = normalizeSearchQuery(rawQuery);
  const hasCredentials = hasRawgCredentials();

  if (!query) {
    return { query: rawQuery.trim(), results: [], hasCredentials };
  }

  if (!hasCredentials) {
    return { query, results: [], hasCredentials: false };
  }

  const variants = prioritizeSearchQueryVariants(query);

  const [games, genresRaw, developersRaw, collectionsRaw] = await Promise.all([
    fetchGameCandidates(query, variants),
    fetchNamedMatches("/genres", variants),
    fetchNamedMatches("/developers", variants),
    fetchNamedMatches("/collections", variants),
  ]);

  const genres = rankByFuzzyMatch(genresRaw, query, (genre) => genre.name, {
    minScore: 24,
  });
  const developers = rankByFuzzyMatch(developersRaw, query, (dev) => dev.name, {
    minScore: 24,
  });
  const collections = rankByFuzzyMatch(
    collectionsRaw,
    query,
    (collection) => collection.name,
    { minScore: 24 },
  );

  const results: PlatformSearchResult[] = [
    ...games.slice(0, 8).map(mapGameResult),
    ...genres.slice(0, 3).map(mapGenreResult),
    ...developers.slice(0, 3).map(mapDeveloperResult),
    ...collections.slice(0, 3).map(mapFranchiseResult),
  ];

  return { query, results, hasCredentials: true };
};
