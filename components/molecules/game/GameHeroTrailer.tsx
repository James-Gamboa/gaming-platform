"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

import { getYoutubeVideoId, isYoutubeMovie } from "@/lib/game-trailer";
import type { RawgMovieItem } from "@/types/rawg-game-detail";
import { cn } from "@/lib/utils";

export type GameHeroTrailerProps = {
  movie: RawgMovieItem | null;
  gameName: string;
  copy: {
    featuredTrailer: string;
    playTrailer: string;
    trailerUnavailable: string;
  };
};

export const GameHeroTrailer = ({
  movie,
  gameName,
  copy,
}: GameHeroTrailerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!movie || isYoutubeMovie(movie)) {
      return;
    }
    const el = videoRef.current;
    if (!el) {
      return;
    }
    el.defaultMuted = true;
    el.muted = true;
    void el.play().catch(() => {
      setIsPlaying(false);
    });
  }, [movie?.id]);

  if (!movie) {
    return (
      <aside className="flex aspect-video w-full items-center justify-center rounded-2xl border border-dashed border-[var(--color-border)]/40 bg-black/35 p-6 text-center backdrop-blur-md">
        <p className="max-w-xs text-sm leading-relaxed text-[var(--color-text-primary)]/70">
          {copy.trailerUnavailable}
        </p>
      </aside>
    );
  }

  const youtubeId = getYoutubeVideoId(movie);

  if (youtubeId) {
    return (
      <aside className="w-full">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-text-accent)]">
          {copy.featuredTrailer}
        </p>
        <section className="overflow-hidden rounded-2xl border border-[var(--color-border)]/40 bg-black shadow-[var(--shadow-card)] ring-1 ring-white/10">
          <iframe
            title={`${movie.name || gameName} trailer`}
            src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="aspect-video w-full bg-black"
          />
          <p className="border-t border-white/10 bg-black/55 px-3 py-2 text-sm font-medium text-[var(--color-text-primary)] backdrop-blur-sm">
            {movie.name || gameName}
          </p>
        </section>
      </aside>
    );
  }

  const handlePlay = () => {
    const el = videoRef.current;
    if (!el) {
      return;
    }
    if (el.paused) {
      void el.play();
      setIsPlaying(true);
      return;
    }
    el.pause();
    setIsPlaying(false);
  };

  return (
    <aside className="w-full">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-text-accent)]">
        {copy.featuredTrailer}
      </p>
      <section className="group relative overflow-hidden rounded-2xl border border-[var(--color-border)]/40 bg-black shadow-[var(--shadow-card)] ring-1 ring-white/10">
        <video
          ref={videoRef}
          autoPlay
          controls
          playsInline
          preload="metadata"
          poster={movie.preview}
          className="aspect-video w-full bg-black object-cover"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          <source src={movie.data.max} type="video/mp4" />
          <source src={movie.data["480"]} type="video/mp4" />
        </video>
        {!isPlaying ? (
          <button
            type="button"
            onClick={handlePlay}
            aria-label={`${copy.playTrailer}: ${movie.name || gameName}`}
            className={cn(
              "absolute inset-0 flex items-center justify-center bg-black/35 transition",
              "opacity-100 group-hover:bg-black/45",
            )}
          >
            <span className="flex size-16 items-center justify-center rounded-full bg-[var(--color-brand-primary)] text-[var(--color-text-inverse)] shadow-lg transition group-hover:scale-105">
              <Play className="ml-1 size-7 fill-current" aria-hidden />
            </span>
          </button>
        ) : null}
        <p className="border-t border-white/10 bg-black/55 px-3 py-2 text-sm font-medium text-[var(--color-text-primary)] backdrop-blur-sm">
          {movie.name || gameName}
        </p>
      </section>
    </aside>
  );
};
