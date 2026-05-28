import "server-only";

import { cache } from "react";

import type { getMessages } from "@/lang/getMessages";
import type { Locale } from "@/lang/locales";
import type {
  GameDetailExperienceProps,
  GameDetailCopy,
} from "@/lib/game-detail-props";
import {
  formatGameDate,
  formatPlaytime,
  getDeveloperNames,
  getGenreNames,
  getPlatformNames,
  getPublisherNames,
  getTagNames,
} from "@/lib/game-format";
import {
  buildPlaytimeEstimates,
  type PlaytimeEstimates,
} from "@/lib/playtime-estimates";
import { translateOverviewToSpanishIfConfigured } from "@/lib/overview-machine-translate";
import {
  buildOverviewSections,
  splitOverviewParagraphs,
} from "@/lib/game-text";
import {
  catalogAdultFilterDisabled,
  isAdultOrientedCatalogEntry,
} from "@/lib/rawg/catalog-content-policy";
import {
  fetchGameDetailBundle,
  fetchRawgGameBySlug,
  pickGameHeroBackground,
  stripRawgHtml,
} from "@/lib/rawg/rawg-game-api";
import type { GamingNewsArticle } from "@/types/gaming-news";

const inferModes = (
  tags: { slug: string; name: string }[],
  locale: Locale,
): string[] => {
  const slugs = tags.map((t) => t.slug);
  const modes: string[] = [];
  const add = (en: string, es: string, match: boolean) => {
    if (match) {
      modes.push(locale === "es" ? es : en);
    }
  };
  add(
    "Single-player",
    "Un jugador",
    slugs.some((s) => s.includes("single")),
  );
  add(
    "Multiplayer",
    "Multijugador",
    slugs.some((s) => s.includes("multiplayer")),
  );
  add(
    "Co-op",
    "Cooperativo",
    slugs.some((s) => s.includes("co-op") || s.includes("coop")),
  );
  add(
    "Online",
    "Online",
    slugs.some((s) => s.includes("online")),
  );
  return modes;
};

const buildCopy = (
  messages: Awaited<ReturnType<typeof getMessages>>,
): GameDetailCopy => messages.game;

export type GameDetailPageData = GameDetailExperienceProps & {
  releaseYear: string;
  modeLabels: string[];
  playtimeEstimates: PlaytimeEstimates;
};

const overviewSectionsIncludeSpanish = (
  sections: ReturnType<typeof buildOverviewSections>,
): boolean =>
  sections.some((section) => {
    if (section.lang !== "es") {
      return false;
    }
    return section.paragraphs.some((p) => p.trim().length > 0);
  });

const buildGameDetailPageDataUncached = async (
  slug: string,
  locale: Locale,
  messages: Awaited<ReturnType<typeof getMessages>>,
  relatedNews: GamingNewsArticle[],
): Promise<GameDetailPageData | null> => {
  const game = await fetchRawgGameBySlug(slug);
  if (!game) {
    return null;
  }

  if (
    !catalogAdultFilterDisabled() &&
    isAdultOrientedCatalogEntry({
      name: game.name,
      name_original: game.name_original,
      slug: game.slug,
      genres: game.genres,
      tags: game.tags,
      esrb_rating: game.esrb_rating,
    })
  ) {
    return null;
  }

  const bundle = await fetchGameDetailBundle(game);
  const heroBackground = pickGameHeroBackground(game);
  const overviewRaw = game.description_raw ?? game.description ?? "";
  let overviewText = overviewRaw.includes("<")
    ? stripRawgHtml(overviewRaw)
    : overviewRaw;

  let overviewSections = buildOverviewSections(overviewText);
  let overviewMachineTranslated = false;

  if (
    locale === "es" &&
    overviewText.trim().length > 0 &&
    !overviewSectionsIncludeSpanish(overviewSections)
  ) {
    const translated =
      await translateOverviewToSpanishIfConfigured(overviewText);
    if (translated) {
      overviewText = translated.text;
      overviewSections = [
        {
          lang: "es",
          paragraphs: splitOverviewParagraphs(translated.text),
        },
      ];
      overviewMachineTranslated = true;
    }
  }

  const releaseYear = game.released
    ? String(new Date(game.released).getFullYear())
    : "TBA";

  return {
    locale,
    game,
    bundle,
    heroBackground,
    overviewText,
    overviewSections,
    overviewMachineTranslated,
    platformNames: getPlatformNames(game),
    genreNames: getGenreNames(game),
    tagNames: getTagNames(game),
    developerNames: getDeveloperNames(game),
    publisherNames: getPublisherNames(game),
    releasedLabel: formatGameDate(game.released, locale),
    playtimeLabel: formatPlaytime(game.playtime, locale),
    playtimeEstimates: buildPlaytimeEstimates(game.playtime),
    relatedNews,
    copy: buildCopy(messages),
    releaseYear,
    modeLabels: inferModes(game.tags ?? [], locale),
  };
};

/** Dedupes RAWG + optional DeepL work when metadata + page render share one request. */
export const buildGameDetailPageData = cache(buildGameDetailPageDataUncached);
