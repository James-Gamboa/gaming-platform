export type PlatformSearchResultType =
  | "game"
  | "genre"
  | "developer"
  | "franchise";

export type PlatformSearchGameResult = {
  type: "game";
  id: number;
  slug: string;
  title: string;
  released: string | null;
  metacritic: number | null;
  rating: number;
  genres: string[];
  imageUrl: string | null;
};

export type PlatformSearchGenreResult = {
  type: "genre";
  id: number;
  slug: string;
  name: string;
  gamesCount: number;
  imageUrl: string | null;
};

export type PlatformSearchDeveloperResult = {
  type: "developer";
  id: number;
  slug: string;
  name: string;
  gamesCount: number;
  imageUrl: string | null;
};

export type PlatformSearchFranchiseResult = {
  type: "franchise";
  id: number;
  slug: string;
  name: string;
  gamesCount: number;
  imageUrl: string | null;
};

export type PlatformSearchResult =
  | PlatformSearchGameResult
  | PlatformSearchGenreResult
  | PlatformSearchDeveloperResult
  | PlatformSearchFranchiseResult;

export type PlatformSearchResponse = {
  query: string;
  results: PlatformSearchResult[];
  hasCredentials: boolean;
};
