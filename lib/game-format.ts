import type { Locale } from "@/lang/locales";
import type { RawgGameDetail } from "@/types/rawg-game-detail";

export const formatGameDate = (iso: string | null, locale: Locale): string => {
  if (!iso) {
    return "—";
  }
  try {
    return new Intl.DateTimeFormat(locale === "es" ? "es" : "en", {
      dateStyle: "long",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
};

export const formatCompactNumber = (value: number, locale: Locale): string =>
  new Intl.NumberFormat(locale === "es" ? "es" : "en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);

export const formatPlaytime = (hours: number, locale: Locale): string => {
  if (hours <= 0) {
    return "—";
  }
  if (locale === "es") {
    return `${hours} h promedio`;
  }
  return `${hours} h average`;
};

export const getPlatformNames = (game: RawgGameDetail): string[] => {
  const fromParent = (game.parent_platforms ?? [])
    .map((entry) => entry.platform?.name)
    .filter((name): name is string => Boolean(name));
  if (fromParent.length > 0) {
    return fromParent;
  }
  return (game.platforms ?? [])
    .map((entry) => entry.platform?.name)
    .filter((name): name is string => Boolean(name));
};

export const getGenreNames = (game: RawgGameDetail): string[] =>
  (game.genres ?? []).map((g) => g.name);

export const getTagNames = (game: RawgGameDetail): string[] =>
  (game.tags ?? []).slice(0, 12).map((t) => t.name);

export const getDeveloperNames = (game: RawgGameDetail): string =>
  (game.developers ?? []).map((d) => d.name).join(", ") || "—";

export const getPublisherNames = (game: RawgGameDetail): string =>
  (game.publishers ?? []).map((p) => p.name).join(", ") || "—";
