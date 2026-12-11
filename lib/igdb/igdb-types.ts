export type IgdbNamedRef = {
  id: number;
  name?: string;
  slug?: string;
};

export type IgdbImageRef = {
  id: number;
  image_id?: string;
};

export type IgdbInvolvedCompany = {
  id: number;
  developer?: boolean;
  publisher?: boolean;
  company?: IgdbNamedRef | null;
};

export type IgdbWebsite = {
  id: number;
  url?: string;
  /** 1 = official site (IGDB website category enum). */
  category?: number;
};

export type IgdbVideo = {
  id: number;
  name?: string;
  video_id?: string;
};

export type IgdbAgeRating = {
  id: number;
  /** 1 = ESRB, 2 = PEGI, … */
  organization?: number;
  rating_category?: number | { id?: number; rating?: string } | null;
};

export type IgdbRelatedGame = {
  id: number;
  name?: string;
  slug?: string;
  first_release_date?: number | null;
  total_rating?: number | null;
  cover?: IgdbImageRef | null;
};

/**
 * Subset of IGDB `/games` fields used by the platform catalog + detail page.
 * @see https://api-docs.igdb.com/#game
 */
export type IgdbGame = {
  id: number;
  name: string;
  slug?: string;
  summary?: string | null;
  storyline?: string | null;
  first_release_date?: number | null;
  cover?: IgdbImageRef | null;
  artworks?: IgdbImageRef[] | null;
  screenshots?: IgdbImageRef[] | null;
  genres?: IgdbNamedRef[] | null;
  themes?: IgdbNamedRef[] | null;
  keywords?: IgdbNamedRef[] | null;
  game_modes?: IgdbNamedRef[] | null;
  player_perspectives?: IgdbNamedRef[] | null;
  platforms?: IgdbNamedRef[] | null;
  involved_companies?: IgdbInvolvedCompany[] | null;
  websites?: IgdbWebsite[] | null;
  videos?: IgdbVideo[] | null;
  age_ratings?: IgdbAgeRating[] | null;
  similar_games?: IgdbRelatedGame[] | null;
  expansions?: IgdbRelatedGame[] | null;
  dlcs?: IgdbRelatedGame[] | null;
  rating?: number | null;
  rating_count?: number | null;
  aggregated_rating?: number | null;
  aggregated_rating_count?: number | null;
  total_rating?: number | null;
  total_rating_count?: number | null;
  hypes?: number | null;
  follows?: number | null;
  /** Deprecated by IGDB in favour of `game_type`. */
  category?: number | null;
  /** IGDB game type id (0 main game, 8 remake, ...). */
  game_type?: number | null;
};
