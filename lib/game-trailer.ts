import type { RawgMovieItem } from "@/types/rawg-game-detail";

const YOUTUBE_EMBED_RE =
  /(?:youtube\.com\/embed\/|youtu\.be\/|youtube\.com\/watch\?v=)([A-Za-z0-9_-]{6,})/i;

export const getYoutubeVideoId = (
  movie: Pick<RawgMovieItem, "data">,
): string | null => {
  const candidate = movie.data.max || movie.data["480"] || "";
  const match = candidate.match(YOUTUBE_EMBED_RE);
  return match?.[1] ?? null;
};

export const isYoutubeMovie = (movie: Pick<RawgMovieItem, "data">): boolean =>
  getYoutubeVideoId(movie) != null;
