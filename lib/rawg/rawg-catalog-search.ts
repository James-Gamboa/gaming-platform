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
  toCatalogSearchParam,
  toSearchSlugCandidate,
} from "@/lib/search/normalize-search-query";
import { getGamePopularityScore } from "@/lib/search/search-popularity";
import {
  searchIgdbCollections,
  searchIgdbCompanies,
  searchIgdbGenres,
  type IgdbNamedCatalogItem,
} from "@/lib/igdb/igdb-games";
import { fetchRawgGames, hasCatalogCredentials } from "@/lib/rawg/rawg-fetch";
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

const GAMES_FETCH_SIZE = 48;
const NAMED_LIST_FETCH_SIZE = 12;
const PRIMARY_VARIANT_BATCH = 3;
const STRONG_FUZZY_MATCH_SCORE = 520;

const sanitizeGameBatch = (batch: RawgGameResult[]): RawgGameResult[] => {
  if (catalogAdultFilterDisabled()) {
    return batch;
  }
  return filterNonAdultCatalogGames(batch);
};

/** IGDB search — no ordering override so relevance stays intact. */
const fetchGamesForVariant = async (
  variant: string,
): Promise<RawgGameResult[]> => {
  const search = toCatalogSearchParam(variant);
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

const mergeNamedResults = (
  batches: IgdbNamedCatalogItem[][],
): IgdbNamedCatalogItem[] => {
  const byId = new Map<number, IgdbNamedCatalogItem>();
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
  genre: IgdbNamedCatalogItem,
): PlatformSearchGenreResult => ({
  type: "genre",
  id: genre.id,
  slug: genre.slug,
  name: genre.name,
  gamesCount: genre.games_count ?? 0,
  imageUrl: genre.image_background ?? null,
});

const mapDeveloperResult = (
  dev: IgdbNamedCatalogItem,
): PlatformSearchDeveloperResult => ({
  type: "developer",
  id: dev.id,
  slug: dev.slug,
  name: dev.name,
  gamesCount: dev.games_count ?? 0,
  imageUrl: dev.image_background ?? null,
});

const mapFranchiseResult = (
  collection: IgdbNamedCatalogItem,
): PlatformSearchFranchiseResult => ({
  type: "franchise",
  id: collection.id,
  slug: collection.slug,
  name: collection.name,
  gamesCount: collection.games_count ?? 0,
  imageUrl: collection.image_background ?? null,
});

const fetchNamedMatches = async (
  searchFn: (
    query: string,
    pageSize?: number,
  ) => Promise<IgdbNamedCatalogItem[]>,
  variants: string[],
): Promise<IgdbNamedCatalogItem[]> => {
  const searchVariants = variants.slice(0, PRIMARY_VARIANT_BATCH);
  const batches = await Promise.all(
    searchVariants.map((variant) => searchFn(variant, NAMED_LIST_FETCH_SIZE)),
  );
  return mergeNamedResults(batches);
};

export const searchPlatformCatalog = async (
  rawQuery: string,
): Promise<PlatformSearchResponse> => {
  const query = normalizeSearchQuery(rawQuery);
  const hasCredentials = hasCatalogCredentials();

  if (!query) {
    return { query: rawQuery.trim(), results: [], hasCredentials };
  }

  if (!hasCredentials) {
    return { query, results: [], hasCredentials: false };
  }

  const variants = prioritizeSearchQueryVariants(query);

  const [games, genresRaw, developersRaw, collectionsRaw] = await Promise.all([
    fetchGameCandidates(query, variants),
    fetchNamedMatches(searchIgdbGenres, variants),
    fetchNamedMatches(searchIgdbCompanies, variants),
    fetchNamedMatches(searchIgdbCollections, variants),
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
