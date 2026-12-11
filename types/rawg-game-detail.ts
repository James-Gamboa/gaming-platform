import type { RawgGameResult, RawgGenre } from "@/types/rawg";

export type RawgNamedEntity = {
  id: number;
  name: string;
  slug: string;
};

export type RawgTag = RawgNamedEntity;

export type RawgEsrbRating = {
  id: number;
  name: string;
  slug: string;
};

export type RawgPlatformEntry = {
  platform: RawgNamedEntity;
  released_at: string | null;
  requirements?: Record<string, string | null>;
};

export type RawgRatingBreakdown = {
  id: number;
  title: string;
  count: number;
  percent: number;
};

export type RawgMetacriticPlatform = {
  metascore: number;
  url: string;
  platform: RawgNamedEntity;
};

export type RawgStore = {
  id: number;
  url: string;
  store: RawgNamedEntity;
};

export type RawgGameDetail = {
  id: number;
  slug: string;
  name: string;
  name_original?: string;
  description?: string;
  description_raw?: string;
  released: string | null;
  tba: boolean;
  background_image: string | null;
  background_image_additional: string | null;
  website: string | null;
  /** Steam app id parsed from IGDB website links, when the game is on Steam. */
  steam_app_id?: number | null;
  rating: number;
  rating_top: number;
  ratings: RawgRatingBreakdown[];
  ratings_count: number;
  metacritic: number | null;
  playtime: number;
  esrb_rating: RawgEsrbRating | null;
  platforms: RawgPlatformEntry[];
  genres: RawgGenre[];
  tags: RawgTag[];
  developers: RawgNamedEntity[];
  publishers: RawgNamedEntity[];
  stores: RawgStore[];
  metacritic_platforms: RawgMetacriticPlatform[];
  achievements_count: number;
  added: number;
  reddit_url: string;
  reddit_name: string;
  reddit_count: number;
  twitch_count: number;
  youtube_count: number;
  screenshots_count: number;
  movies_count: number;
  suggestions_count: number;
  additions_count: number;
  parent_platforms: Array<{ platform: RawgNamedEntity }>;
  short_screenshots?: Array<{ id: number; image: string }>;
  /**
   * IGDB-hydrated extras used to fill the detail bundle without extra
   * round-trips (trailers / DLC / similar). Not shown as UI fields directly.
   */
  igdbExtras?: {
    movies: RawgMovieItem[];
    additions: RawgGameResult[];
    similar: RawgGameResult[];
  };
};

export type RawgScreenshotItem = {
  id: number;
  image: string;
  width?: number;
  height?: number;
};

export type RawgScreenshotsResponse = {
  count: number;
  results: RawgScreenshotItem[];
};

export type RawgMovieItem = {
  id: number;
  name: string;
  preview: string;
  data: {
    max: string;
    "480": string;
  };
};

export type RawgMoviesResponse = {
  count: number;
  results: RawgMovieItem[];
};

export type RawgAchievementsResponse = {
  count: number;
  results: Array<{
    id: number;
    name: string;
    description: string;
    image: string;
    percent: string;
  }>;
};

export type RawgAdditionsResponse = {
  count: number;
  results: RawgGameResult[];
};

export type GameDetailBundle = {
  screenshots: RawgScreenshotItem[];
  movies: RawgMovieItem[];
  achievements: RawgAchievementsResponse["results"];
  additions: RawgGameResult[];
  similar: RawgGameResult[];
};
