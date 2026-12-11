import { buildIgdbImageUrl } from "@/lib/igdb/igdb-image";
import type {
  IgdbAgeRating,
  IgdbGame,
  IgdbRelatedGame,
  IgdbWebsite,
} from "@/lib/igdb/igdb-types";
import type { RawgGameResult, RawgGenre } from "@/types/rawg";
import type {
  RawgGameDetail,
  RawgMovieItem,
  RawgNamedEntity,
} from "@/types/rawg-game-detail";

const unixToIsoDate = (unix: number | null | undefined): string | null => {
  if (unix == null || !Number.isFinite(unix) || unix <= 0) {
    return null;
  }
  try {
    return new Date(unix * 1000).toISOString().slice(0, 10);
  } catch {
    return null;
  }
};

/** IGDB user rating is 0–100; IGDB-style UI expects ~0–5. */
const toFiveStarRating = (score: number | null | undefined): number => {
  if (score == null || !Number.isFinite(score) || score <= 0) {
    return 0;
  }
  return Math.round((score / 20) * 10) / 10;
};

const toMetacritic = (score: number | null | undefined): number | null => {
  if (score == null || !Number.isFinite(score) || score <= 0) {
    return null;
  }
  return Math.round(score);
};

const mapNamedEntity = (ref: {
  id: number;
  name?: string;
  slug?: string;
}): RawgNamedEntity => ({
  id: ref.id,
  name: ref.name ?? "",
  slug: ref.slug ?? String(ref.id),
});

const mapGenres = (game: IgdbGame): RawgGenre[] =>
  (game.genres ?? [])
    .filter((g) => Boolean(g.name))
    .map((g) => mapNamedEntity(g));

/** IGDB website category 1 = official. */
const OFFICIAL_WEBSITE_CATEGORY = 1;

const pickOfficialWebsite = (
  websites: IgdbWebsite[] | null | undefined,
): string | null => {
  if (!websites?.length) {
    return null;
  }
  const official = websites.find(
    (site) =>
      site.category === OFFICIAL_WEBSITE_CATEGORY && Boolean(site.url?.trim()),
  );
  if (official?.url?.trim()) {
    return official.url.trim();
  }
  const preferred = websites.find((site) => {
    const url = site.url?.toLowerCase() ?? "";
    return (
      url.includes("nintendo.") ||
      url.includes("playstation.") ||
      url.includes("xbox.") ||
      url.includes("steampowered.") ||
      url.includes("epicgames.")
    );
  });
  if (preferred?.url?.trim()) {
    return preferred.url.trim();
  }
  return websites.find((site) => site.url?.trim())?.url?.trim() ?? null;
};

const STEAM_APP_URL = /^https?:\/\/store\.steampowered\.com\/app\/(\d+)/i;

/** Steam app id from an IGDB website entry such as store.steampowered.com/app/730. */
const pickSteamAppId = (
  websites: IgdbWebsite[] | null | undefined,
): number | null => {
  for (const site of websites ?? []) {
    const match = site.url?.trim().match(STEAM_APP_URL);
    if (match) {
      return Number.parseInt(match[1], 10);
    }
  }
  return null;
};

const ESRB_ORGANIZATION = 1;

const esrbLabelFromCategory = (
  ratingCategory: IgdbAgeRating["rating_category"],
): string | null => {
  if (ratingCategory == null) {
    return null;
  }
  if (typeof ratingCategory === "object" && ratingCategory.rating) {
    const code = ratingCategory.rating.trim();
    const labels: Record<string, string> = {
      RP: "Rating Pending",
      EC: "Early Childhood",
      E: "Everyone",
      "E10+": "Everyone 10+",
      T: "Teen",
      M: "Mature",
      AO: "Adults Only",
    };
    return labels[code] ?? code;
  }
  if (typeof ratingCategory === "number") {
    const byId: Record<number, string> = {
      1: "Rating Pending",
      2: "Early Childhood",
      3: "Everyone",
      4: "Everyone 10+",
      5: "Teen",
      6: "Mature",
      7: "Adults Only",
    };
    return byId[ratingCategory] ?? null;
  }
  return null;
};

const mapEsrbRating = (
  ratings: IgdbAgeRating[] | null | undefined,
): RawgGameDetail["esrb_rating"] => {
  const esrb = (ratings ?? []).find(
    (r) => r.organization === ESRB_ORGANIZATION,
  );
  if (!esrb) {
    return null;
  }
  const name = esrbLabelFromCategory(esrb.rating_category);
  if (!name) {
    return null;
  }
  return {
    id: esrb.id,
    name,
    slug: name.toLowerCase().replace(/\s+/g, "-"),
  };
};

const mapRelatedGame = (game: IgdbRelatedGame): RawgGameResult | null => {
  if (!game.name) {
    return null;
  }
  const cover = buildIgdbImageUrl(game.cover?.image_id, "cover_big_2x");
  return {
    id: game.id,
    slug: game.slug || String(game.id),
    name: game.name,
    released: unixToIsoDate(game.first_release_date),
    background_image: cover,
    short_screenshots: [],
    rating: toFiveStarRating(game.total_rating),
    ratings_count: 0,
    metacritic: null,
    genres: [],
    tags: [],
    esrb_rating: null,
    added: 0,
  };
};

export const mapIgdbVideosToMovies = (game: IgdbGame): RawgMovieItem[] =>
  (game.videos ?? [])
    .filter((video) => Boolean(video.video_id?.trim()))
    .map((video) => {
      const videoId = video.video_id!.trim();
      const youtube = `https://www.youtube.com/embed/${videoId}`;
      return {
        id: video.id,
        name: video.name ?? "Trailer",
        preview: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
        data: {
          max: youtube,
          "480": youtube,
        },
      };
    });

export const mapIgdbRelatedGames = (
  games: IgdbRelatedGame[] | null | undefined,
): RawgGameResult[] =>
  (games ?? [])
    .map(mapRelatedGame)
    .filter((item): item is RawgGameResult => item != null);

/**
 * Maps an IGDB game into the existing catalog card shape (historically IGDB-shaped).
 */
export const mapIgdbGameToCatalogResult = (game: IgdbGame): RawgGameResult => {
  const cover = buildIgdbImageUrl(game.cover?.image_id, "cover_big_2x");
  const screenshots = (game.screenshots ?? [])
    .map((shot) => buildIgdbImageUrl(shot.image_id, "screenshot_big"))
    .filter((url): url is string => Boolean(url))
    .slice(0, 8)
    .map((image) => ({ image }));

  const ratingSource = game.total_rating ?? game.rating ?? null;
  const ratingsCount =
    game.total_rating_count ?? game.rating_count ?? game.hypes ?? 0;

  return {
    id: game.id,
    slug: game.slug || String(game.id),
    name: game.name,
    released: unixToIsoDate(game.first_release_date),
    background_image: cover,
    short_screenshots: screenshots,
    rating: toFiveStarRating(ratingSource),
    ratings_count: ratingsCount,
    metacritic: toMetacritic(game.aggregated_rating),
    genres: mapGenres(game),
    tags: (game.themes ?? [])
      .filter((t) => Boolean(t.name))
      .map((t) => mapNamedEntity(t)),
    esrb_rating: null,
    added: game.hypes ?? game.follows ?? 0,
    signals: {
      hypes: game.hypes ?? 0,
      follows: game.follows ?? 0,
      ratingCount: game.total_rating_count ?? game.rating_count ?? 0,
      criticCount: game.aggregated_rating_count ?? 0,
    },
    playtime: undefined,
  };
};

const buildDetailDescription = (game: IgdbGame): string | undefined => {
  const summary = game.summary?.trim();
  const storyline = game.storyline?.trim();
  if (summary && storyline && storyline !== summary) {
    return `${summary}\n\n${storyline}`;
  }
  return summary || storyline || undefined;
};

export const mapIgdbGameToDetail = (game: IgdbGame): RawgGameDetail => {
  const base = mapIgdbGameToCatalogResult(game);
  const artwork =
    buildIgdbImageUrl(game.artworks?.[0]?.image_id, "1080p") ??
    buildIgdbImageUrl(game.screenshots?.[0]?.image_id, "screenshot_huge");

  const platforms = (game.platforms ?? [])
    .filter((p) => Boolean(p.name))
    .map((p) => ({
      platform: mapNamedEntity(p),
      released_at: base.released,
    }));

  const developers = (game.involved_companies ?? [])
    .filter((row) => row.developer && row.company?.name)
    .map((row) => mapNamedEntity(row.company!));

  const publishers = (game.involved_companies ?? [])
    .filter((row) => row.publisher && row.company?.name)
    .map((row) => mapNamedEntity(row.company!));

  const themeTags = (game.themes ?? [])
    .filter((t) => Boolean(t.name))
    .map((t) => mapNamedEntity(t));
  const keywordTags = (game.keywords ?? [])
    .filter((k) => Boolean(k.name))
    .map((k) => mapNamedEntity(k));
  const modeTags = (game.game_modes ?? [])
    .filter((m) => Boolean(m.name))
    .map((m) => mapNamedEntity(m));
  const perspectiveTags = (game.player_perspectives ?? [])
    .filter((p) => Boolean(p.name))
    .map((p) => mapNamedEntity(p));

  const tags = [...modeTags, ...perspectiveTags, ...themeTags, ...keywordTags]
    .filter(
      (tag, index, all) =>
        all.findIndex((candidate) => candidate.id === tag.id) === index,
    )
    .slice(0, 24);

  const description = buildDetailDescription(game);
  const movies = mapIgdbVideosToMovies(game);
  const additions = [
    ...mapIgdbRelatedGames(game.dlcs),
    ...mapIgdbRelatedGames(game.expansions),
  ].filter(
    (item, index, all) => all.findIndex((c) => c.id === item.id) === index,
  );
  const similar = mapIgdbRelatedGames(game.similar_games);

  return {
    id: base.id,
    slug: base.slug,
    name: base.name,
    name_original: base.name,
    description,
    description_raw: description,
    released: base.released,
    tba: !base.released,
    background_image: base.background_image,
    background_image_additional:
      artwork ?? base.short_screenshots?.[0]?.image ?? null,
    website: pickOfficialWebsite(game.websites),
    steam_app_id: pickSteamAppId(game.websites),
    rating: base.rating,
    rating_top: 5,
    ratings: [],
    ratings_count: base.ratings_count,
    metacritic: base.metacritic ?? null,
    playtime: 0,
    esrb_rating: mapEsrbRating(game.age_ratings),
    platforms,
    genres: base.genres ?? [],
    tags,
    developers,
    publishers,
    stores: [],
    metacritic_platforms: [],
    achievements_count: 0,
    added: base.added ?? 0,
    reddit_url: "",
    reddit_name: "",
    reddit_count: 0,
    twitch_count: 0,
    youtube_count: movies.length,
    screenshots_count: base.short_screenshots?.length ?? 0,
    movies_count: movies.length,
    suggestions_count: similar.length,
    additions_count: additions.length,
    parent_platforms: platforms.map((entry) => ({ platform: entry.platform })),
    short_screenshots: (base.short_screenshots ?? []).map((s, index) => ({
      id: index,
      image: s.image,
    })),
    igdbExtras: {
      movies,
      additions,
      similar,
    },
  };
};
