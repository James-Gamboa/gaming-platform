import type { GameOverviewSection } from "@/lib/game-text";
import type {
  GameDetailBundle,
  RawgGameDetail,
} from "@/types/rawg-game-detail";
import type { GamingNewsArticle } from "@/types/gaming-news";
import type { Locale } from "@/lang/locales";

/** Serializable props passed from server page to client game experience. */
export type GameDetailExperienceProps = {
  locale: Locale;
  game: RawgGameDetail;
  bundle: GameDetailBundle;
  heroBackground: string | null;
  overviewText: string;
  overviewSections: GameOverviewSection[];
  /** True when overview was auto-translated for Spanish (DeepL); needs `DEEPL_AUTH_KEY`. */
  overviewMachineTranslated?: boolean;
  platformNames: string[];
  genreNames: string[];
  tagNames: string[];
  developerNames: string;
  publisherNames: string;
  releasedLabel: string;
  playtimeLabel: string;
  relatedNews: GamingNewsArticle[];
  copy: GameDetailCopy;
};

export type GameDetailCopy = {
  breadcrumbs: { home: string; explore: string; game: string };
  hero: {
    watchTrailer: string;
    officialSite: string;
    share: string;
    shareCopied: string;
    metacritic: string;
    userScore: string;
    releaseYear: string;
    /** Contains `{count}`. */
    steamPlayersNow: string;
    featuredTrailer: string;
    playTrailer: string;
    trailerUnavailable: string;
  };
  facts: {
    title: string;
    release: string;
    developers: string;
    publishers: string;
    esrb: string;
    playtime: string;
    tags: string;
    modes: string;
    website: string;
    achievements: string;
  };
  metrics: {
    title: string;
    metacritic: string;
    community: string;
    popularity: string;
    ratingsBreakdown: string;
    positive: string;
    mixed: string;
    low: string;
  };
  playtimeBeat: {
    title: string;
    subtitle: string;
    disclaimer: string;
    main: string;
    extras: string;
    completionist: string;
    average: string;
    communityBadge: string;
    noData: string;
  };
  tabs: {
    overview: string;
    screenshots: string;
    trailers: string;
    dlc: string;
    achievements: string;
    reviews: string;
    similar: string;
    news: string;
  };
  sections: {
    noScreenshots: string;
    noTrailers: string;
    noDlc: string;
    noAchievements: string;
    noSimilar: string;
    noNews: string;
    playersAlsoLiked: string;
    recentlyViewed: string;
    openGallery: string;
    readArticle: string;
    viewGame: string;
    criticScore: string;
    communityReviews: string;
    basedOnRatings: string;
    trailerNote: string;
    overviewHeadingEn: string;
    overviewHeadingEs: string;
    overviewHeadingNeutral: string;
    overviewLanguagesHint: string;
    overviewMachineTranslatedHint: string;
  };
  a11y: {
    hero: string;
    gallery: string;
    closeLightbox: string;
    trailerCarousel: string;
    similarCarousel: string;
  };
};
