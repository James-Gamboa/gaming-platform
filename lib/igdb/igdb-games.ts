import "server-only";

import { igdbRequest } from "@/lib/igdb/igdb-fetch";
import { catalogAdultFilterDisabled } from "@/lib/rawg/catalog-content-policy";
import { buildIgdbImageUrl } from "@/lib/igdb/igdb-image";
import {
  mapIgdbGameToCatalogResult,
  mapIgdbGameToDetail,
} from "@/lib/igdb/igdb-map-catalog";
import type { IgdbGame } from "@/lib/igdb/igdb-types";
import type { RawgGamesQuery } from "@/lib/rawg/rawg-fetch";
import type {
  RawgGamesListResponse,
  RawgGenresListResponse,
} from "@/types/rawg";
import type { RawgGameDetail } from "@/types/rawg-game-detail";

const GAME_LIST_FIELDS = [
  "name",
  "slug",
  "summary",
  "first_release_date",
  "cover.image_id",
  "screenshots.image_id",
  "genres.name",
  "genres.slug",
  "themes.name",
  "themes.slug",
  "rating",
  "rating_count",
  "aggregated_rating",
  "aggregated_rating_count",
  "total_rating",
  "total_rating_count",
  "hypes",
  "follows",
  "category",
  "game_type",
].join(",");

/**
 * IGDB `game_type` ids kept in discovery listings: 0 main game, 4 standalone
 * expansion, 8 remake, 9 remaster, 10 expanded game, 11 port. Dropped: DLC (1),
 * expansion (2), bundle (3), mod (5), episode (6), season (7), fork, pack, update.
 * Ids follow IGDB's game_type enum (the docs expose it as a runtime endpoint).
 * `game_type` can still be null on some entries, so null is allowed through.
 */
const LISTING_GAME_TYPES = [0, 4, 8, 9, 10, 11];
const LISTING_GAME_TYPE_CLAUSE = `(game_type = (${LISTING_GAME_TYPES.join(",")}) | game_type = null)`;

/**
 * IGDB theme id 42 is "Erotic". Excluding it in the query keeps adult titles
 * from filling the rails before the name/tag-based post-filter runs.
 */
const IGDB_EROTIC_THEME_ID = 42;
const LISTING_ADULT_THEME_CLAUSE = `(themes = null | themes != (${IGDB_EROTIC_THEME_ID}))`;

const GAME_DETAIL_FIELDS = [
  GAME_LIST_FIELDS,
  "storyline",
  "artworks.image_id",
  "keywords.name",
  "game_modes.name",
  "player_perspectives.name",
  "platforms.name",
  "platforms.slug",
  "involved_companies.company.name",
  "involved_companies.company.slug",
  "involved_companies.developer",
  "involved_companies.publisher",
  "websites.url",
  "websites.category",
  "videos.name",
  "videos.video_id",
  "age_ratings.organization",
  "age_ratings.rating_category.rating",
  "similar_games.name",
  "similar_games.slug",
  "similar_games.cover.image_id",
  "similar_games.first_release_date",
  "similar_games.total_rating",
  "expansions.name",
  "expansions.slug",
  "expansions.cover.image_id",
  "expansions.first_release_date",
  "dlcs.name",
  "dlcs.slug",
  "dlcs.cover.image_id",
  "dlcs.first_release_date",
].join(",");

const escapeApicalypseString = (value: string): string =>
  value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

const parseIsoToUnix = (iso: string): number | null => {
  const ms = Date.parse(`${iso}T00:00:00.000Z`);
  if (!Number.isFinite(ms)) {
    return null;
  }
  return Math.floor(ms / 1000);
};

const sortClauseForOrdering = (ordering?: string): string => {
  switch (ordering) {
    case "-added":
      return "sort hypes desc;";
    case "added":
      return "sort hypes asc;";
    /** Candidate pool for relevance ranking: most-rated first, hypes not required. */
    case "-ratingcount":
      return "sort total_rating_count desc;";
    case "-released":
      return "sort first_release_date desc;";
    case "released":
      return "sort first_release_date asc;";
    case "-rating":
      return "sort total_rating desc;";
    case "rating":
      return "sort total_rating asc;";
    case "-metacritic":
      return "sort aggregated_rating desc;";
    case "metacritic":
      return "sort aggregated_rating asc;";
    default:
      return "sort hypes desc;";
  }
};

/**
 * IGDB leaves `category` null on many recent titles, so `category = 0` empties
 * discovery rails. Prefer cover + version_parent, and require sort fields when
 * ordering by nullable metrics (hypes / ratings).
 */
const nullSafeSortClauses = (
  ordering?: string,
  options?: { allTimeRatings?: boolean },
): string[] => {
  switch (ordering) {
    case "-added":
    case "added":
      return ["hypes != null"];
    case "-rating":
    case "rating": {
      const clauses = ["total_rating != null"];
      /**
       * All-time “best rated” rails: require enough votes so one-off 100s don’t
       * bury classics (e.g. Ocarina of Time).
       */
      if (options?.allTimeRatings) {
        clauses.push("total_rating_count >= 80");
      }
      return clauses;
    }
    case "-metacritic":
    case "metacritic":
      return ["aggregated_rating != null"];
    default:
      return [];
  }
};

const buildWhereClauses = (query: RawgGamesQuery): string[] => {
  const clauses: string[] = [];

  if (query.excludeAdditions || query.excludeParents) {
    clauses.push("cover != null");
    /**
     * `version_parent = null` drops editions (GOTY, deluxe). Remakes are separate
     * entries with game_type 8, so they are kept by the allowlist below.
     */
    clauses.push("version_parent = null");
    /**
     * The game_type allowlist only shapes discovery listings. Name searches keep
     * DLC/expansions reachable by title; the adult filter still applies to both.
     */
    if (!query.search?.trim()) {
      clauses.push(LISTING_GAME_TYPE_CLAUSE);
    }
    if (!catalogAdultFilterDisabled()) {
      clauses.push(LISTING_ADULT_THEME_CLAUSE);
    }
  }

  if (query.dates) {
    const [startIso, endIso] = query.dates.split(",");
    const startUnix = startIso ? parseIsoToUnix(startIso.trim()) : null;
    const endUnix = endIso ? parseIsoToUnix(endIso.trim()) : null;
    if (startUnix != null) {
      clauses.push(`first_release_date >= ${startUnix}`);
    }
    if (endUnix != null) {
      /** Inclusive end-of-day */
      clauses.push(`first_release_date <= ${endUnix + 86_399}`);
    }
  }

  if (query.metacritic) {
    const [minRaw, maxRaw] = query.metacritic.split(",");
    const min = Number.parseFloat(minRaw ?? "");
    const max = Number.parseFloat(maxRaw ?? "");
    if (Number.isFinite(min)) {
      clauses.push(`aggregated_rating >= ${min}`);
    }
    if (Number.isFinite(max)) {
      clauses.push(`aggregated_rating <= ${max}`);
    }
  }

  if (query.genres) {
    const ids = query.genres
      .split(",")
      .map((part) => Number.parseInt(part.trim(), 10))
      .filter((id) => Number.isFinite(id) && id > 0);
    if (ids.length === 1) {
      clauses.push(`genres = ${ids[0]}`);
    } else if (ids.length > 1) {
      clauses.push(`genres = (${ids.join(",")})`);
    }
  }

  if (!query.search?.trim()) {
    const allTimeRatings =
      (query.ordering === "-rating" || query.ordering === "rating") &&
      !query.dates &&
      !query.genres;
    clauses.push(...nullSafeSortClauses(query.ordering, { allTimeRatings }));
  }

  return clauses;
};

export const buildIgdbGamesApicalypse = (query: RawgGamesQuery): string => {
  const limit = Math.min(Math.max(query.pageSize || 20, 1), 50);
  const page = query.page && query.page > 1 ? query.page : 1;
  const offset = (page - 1) * limit;

  const parts: string[] = [`fields ${GAME_LIST_FIELDS};`, `limit ${limit};`];
  if (offset > 0) {
    parts.push(`offset ${offset};`);
  }

  if (query.search?.trim()) {
    parts.push(`search "${escapeApicalypseString(query.search.trim())}";`);
  } else {
    parts.push(sortClauseForOrdering(query.ordering));
  }

  const where = buildWhereClauses(query);
  if (where.length > 0) {
    parts.push(`where ${where.join(" & ")};`);
  }

  return parts.join(" ");
};

export const fetchIgdbGamesList = async (
  query: RawgGamesQuery,
): Promise<RawgGamesListResponse | null> => {
  const body = buildIgdbGamesApicalypse(query);
  const games = await igdbRequest<IgdbGame[]>("games", body);
  if (!games) {
    return null;
  }

  const results = games.map(mapIgdbGameToCatalogResult);
  return {
    count: results.length,
    next: null,
    previous: null,
    results,
  };
};

export const fetchIgdbGameBySlug = async (
  slugOrId: string,
): Promise<RawgGameDetail | null> => {
  const trimmed = slugOrId.trim();
  if (!trimmed) {
    return null;
  }

  const asId = Number.parseInt(trimmed, 10);
  const where =
    Number.isFinite(asId) && String(asId) === trimmed
      ? `where id = ${asId};`
      : `where slug = "${escapeApicalypseString(trimmed)}";`;

  const body = `fields ${GAME_DETAIL_FIELDS}; ${where} limit 1;`;
  const games = await igdbRequest<IgdbGame[]>("games", body);
  const game = games?.[0];
  if (!game) {
    return null;
  }
  return mapIgdbGameToDetail(game);
};

export const fetchIgdbGameScreenshots = async (
  gameId: number,
): Promise<Array<{ id: number; image: string }>> => {
  const body = `fields screenshots.image_id; where id = ${gameId}; limit 1;`;
  const games = await igdbRequest<IgdbGame[]>("games", body, 86_400);
  const shots = games?.[0]?.screenshots ?? [];
  return shots
    .map((shot, index) => {
      const image = buildIgdbImageUrl(shot.image_id, "screenshot_huge");
      if (!image) {
        return null;
      }
      return { id: shot.id ?? index, image };
    })
    .filter((item): item is { id: number; image: string } => item != null);
};

export const searchIgdbGames = async (
  search: string,
  pageSize = 40,
): Promise<RawgGamesListResponse | null> => {
  return fetchIgdbGamesList({
    pageSize,
    search,
    excludeAdditions: true,
  });
};

type IgdbGenreRow = {
  id: number;
  name?: string;
  slug?: string;
};

type IgdbNamedSearchRow = {
  id: number;
  name?: string;
  slug?: string;
  logo?: { image_id?: string } | null;
};

export type IgdbNamedCatalogItem = {
  id: number;
  name: string;
  slug: string;
  games_count: number;
  image_background: string | null;
};

export const fetchIgdbGenresList = async (
  pageSize = 40,
): Promise<RawgGenresListResponse | null> => {
  const limit = Math.min(Math.max(pageSize, 1), 50);
  const body = `fields name,slug; limit ${limit}; sort name asc;`;
  const rows = await igdbRequest<IgdbGenreRow[]>("genres", body, 86_400);
  if (!rows) {
    return null;
  }
  const results = rows
    .filter((row) => Boolean(row.name))
    .map((row) => ({
      id: row.id,
      name: row.name ?? "",
      slug: row.slug ?? String(row.id),
      games_count: 0,
      image_background: null,
    }));
  return {
    count: results.length,
    next: null,
    previous: null,
    results,
  };
};

const searchIgdbEndpoint = async (
  endpoint: "genres" | "companies" | "collections",
  query: string,
  pageSize: number,
): Promise<IgdbNamedCatalogItem[]> => {
  const trimmed = query.trim();
  if (!trimmed) {
    return [];
  }
  const limit = Math.min(Math.max(pageSize, 1), 20);
  const body =
    endpoint === "companies"
      ? `search "${escapeApicalypseString(trimmed)}"; fields name,slug,logo.image_id; limit ${limit};`
      : `search "${escapeApicalypseString(trimmed)}"; fields name,slug; limit ${limit};`;

  const rows = await igdbRequest<IgdbNamedSearchRow[]>(endpoint, body, 300);
  if (!rows) {
    return [];
  }

  return rows
    .filter((row) => Boolean(row.name))
    .map((row) => ({
      id: row.id,
      name: row.name ?? "",
      slug: row.slug ?? String(row.id),
      games_count: 0,
      image_background: buildIgdbImageUrl(row.logo?.image_id, "cover_big"),
    }));
};

export const searchIgdbGenres = (query: string, pageSize = 12) =>
  searchIgdbEndpoint("genres", query, pageSize);

export const searchIgdbCompanies = (query: string, pageSize = 12) =>
  searchIgdbEndpoint("companies", query, pageSize);

export const searchIgdbCollections = (query: string, pageSize = 12) =>
  searchIgdbEndpoint("collections", query, pageSize);
