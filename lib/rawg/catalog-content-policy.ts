/**
 * Keeps sexually-oriented catalog titles off discovery rails and game detail routes.
 * Uses RAWG tags/genres/ESRB when present, plus title/slug heuristics (“porn pack”, etc.).
 */

export type RawgCatalogSignals = {
  name?: string | null | undefined;
  name_original?: string | null | undefined;
  slug?: string | null | undefined;
  genres?: ReadonlyArray<{ slug: string }> | undefined;
  tags?: ReadonlyArray<{ slug: string }> | undefined;
  esrb_rating?: { slug: string } | null | undefined;
};

const BLOCKED_GENRE_SLUGS = new Set([
  "adult",
]);

/** Exact tag slugs known on RAWG / common sexual-content buckets */
const BLOCKED_TAG_SLUGS = new Set([
  "nsfw",
  "adult",
  "adults-only",
  "erotic",
  "hentai",
  "sexual-content",
  "sexual-themes",
  "pornographic",
]);

const TITLE_ADULT_PATTERNS: readonly RegExp[] = [
  /\bporno\b/i,
  /\bporn\b/i,
  /\bpornografía\b/i,
  /\bpornographic\b/i,
  /\berótico\b/i,
  /\berotic\b/i,
  /\bxxx\b/i,
  /\bhentai\b/i,
  /\bnsfw\b/i,
  /porn\s+pack/i,
  /\bmega\s+porn\b/i,
  /\badult\s+only\b/i,
  /\bsex\s+simulator\b/i,
];

const blockedEsrbSlug = (slug: string): boolean => {
  const s = slug.toLowerCase();
  return s === "adults-only" || s === "ao";
};

const tagSlugSignalsSexualContent = (slug: string): boolean => {
  const s = slug.toLowerCase();
  if (BLOCKED_TAG_SLUGS.has(s)) {
    return true;
  }
  if (s.includes("hentai") || s.includes("erotic") || s.includes("nsfw")) {
    return true;
  }
  if (s.includes("sexual-content") || s.includes("pornographic")) {
    return true;
  }
  return false;
};

export const titleOrSlugSignalsAdultContent = (
  name?: string | null,
  nameOriginal?: string | null,
  slug?: string | null,
): boolean => {
  const chunks: string[] = [];
  if (name?.trim()) {
    chunks.push(name.trim());
  }
  if (nameOriginal?.trim()) {
    chunks.push(nameOriginal.trim());
  }
  if (slug?.trim()) {
    chunks.push(slug.trim().replace(/-/g, " "));
  }

  for (const chunk of chunks) {
    for (const re of TITLE_ADULT_PATTERNS) {
      if (re.test(chunk)) {
        return true;
      }
    }
  }

  return false;
};

export const isAdultOrientedCatalogEntry = (
  entry: RawgCatalogSignals,
): boolean => {
  if (
    titleOrSlugSignalsAdultContent(
      entry.name ?? undefined,
      entry.name_original ?? undefined,
      entry.slug ?? undefined,
    )
  ) {
    return true;
  }

  const esrbSlug = entry.esrb_rating?.slug;
  if (esrbSlug && blockedEsrbSlug(esrbSlug)) {
    return true;
  }

  for (const g of entry.genres ?? []) {
    if (BLOCKED_GENRE_SLUGS.has(g.slug.toLowerCase())) {
      return true;
    }
  }

  for (const t of entry.tags ?? []) {
    if (tagSlugSignalsSexualContent(t.slug)) {
      return true;
    }
  }

  return false;
};

export const filterNonAdultCatalogGames = <T extends RawgCatalogSignals>(
  games: readonly T[],
): T[] => games.filter((g) => !isAdultOrientedCatalogEntry(g));

export const catalogAdultFilterDisabled = (): boolean =>
  process.env.RAWG_DISABLE_ADULT_FILTER?.trim() === "1";
