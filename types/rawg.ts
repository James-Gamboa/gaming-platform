/** Minimal IGDB game shape used by this app (see https://rawg.io/apidocs). */
export type RawgGenre = {
  id: number;
  name: string;
  slug: string;
};

export type RawgScreenshot = {
  image: string;
};

export type RawgEsrbRatingBrief = {
  id: number;
  name: string;
  slug: string;
};

export type RawgGameSignals = {
  hypes: number;
  follows: number;
  /** IGDB total_rating_count (users + critics). */
  ratingCount: number;
  /** IGDB aggregated_rating_count (critic coverage). */
  criticCount: number;
};

export type RawgGameResult = {
  id: number;
  slug: string;
  name: string;
  released: string | null;
  background_image: string | null;
  short_screenshots?: RawgScreenshot[];
  rating: number;
  ratings_count: number;
  metacritic?: number | null;
  genres?: RawgGenre[];
  /** Present on many `/games` list responses — used for mature-content filtering */
  tags?: RawgGenre[];
  esrb_rating?: RawgEsrbRatingBrief | null;
  /** Wishlist/backlog momentum on IGDB — used in hybrid ranking when present */
  added?: number;
  /** Raw IGDB popularity signals kept for relevance ranking (id is the IGDB game id). */
  signals?: RawgGameSignals;
  /** Community-reported average hours — used for playtime filters */
  playtime?: number;
};

export type RawgGamesListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: RawgGameResult[];
};

export type RawgGenreResult = {
  id: number;
  name: string;
  slug: string;
  games_count: number;
  image_background: string | null;
};

export type RawgGenresListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: RawgGenreResult[];
};
