export const MIN_SEARCH_QUERY_LENGTH = 2;

/** Soft cap for outbound IGDB `search` params (URL safety only — not a UI limit). */
export const CATALOG_SEARCH_PARAM_MAX_LENGTH = 512;

/** Soft cap for API route validation (abuse guard, not UX). */
export const SEARCH_QUERY_API_MAX_LENGTH = 2048;

const MAX_SEARCH_VARIANTS = 12;
const MAX_TOKEN_VARIANTS = 8;

/**
 * Case-insensitive, accent-stripped, punctuation-collapsed text for comparisons.
 */
export const normalizeSearchText = (value: string): string =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Removes all whitespace — "star field" and "StarField" both become "starfield". */
export const collapseSearchSpaces = (value: string): string =>
  normalizeSearchText(value).replace(/\s+/g, "");

export const tokenizeSearchQuery = (query: string): string[] => {
  const normalized = normalizeSearchText(query);
  if (!normalized) {
    return [];
  }
  return normalized.split(" ").filter((token) => token.length > 0);
};

/** User-facing query: trim only — no artificial character limit. */
export const sanitizeSearchQueryInput = (raw: string): string => raw.trim();

export const normalizeSearchQuery = (raw: string): string | null => {
  const trimmed = sanitizeSearchQueryInput(raw);
  const normalized = normalizeSearchText(trimmed);
  if (normalized.length < MIN_SEARCH_QUERY_LENGTH) {
    return null;
  }
  return trimmed;
};

/** Catalog API search param encoding — long phrases are truncated only at the network boundary. */
export const toCatalogSearchParam = (query: string): string => {
  const trimmed = query.trim();
  if (trimmed.length <= CATALOG_SEARCH_PARAM_MAX_LENGTH) {
    return trimmed;
  }
  return trimmed.slice(0, CATALOG_SEARCH_PARAM_MAX_LENGTH);
};

/**
 * Unique IGDB `search` strings to query in parallel (spacing / casing variants).
 * Caps variant count for performance on very long phrases — not input length.
 */
export const buildSearchQueryVariants = (raw: string): string[] => {
  const trimmed = sanitizeSearchQueryInput(raw);
  const normalized = normalizeSearchText(trimmed);
  if (normalized.length < MIN_SEARCH_QUERY_LENGTH) {
    return [];
  }

  const variants = new Set<string>();
  variants.add(trimmed);
  variants.add(normalized);

  const collapsed = collapseSearchSpaces(trimmed);
  if (collapsed.length >= MIN_SEARCH_QUERY_LENGTH) {
    variants.add(collapsed);
  }

  const tokens = tokenizeSearchQuery(trimmed)
    .filter((token) => token.length >= MIN_SEARCH_QUERY_LENGTH)
    .slice(0, MAX_TOKEN_VARIANTS);

  for (const token of tokens) {
    variants.add(token);
  }

  if (tokens.length > 1) {
    variants.add(tokens.join(" "));
    variants.add(tokens.join(""));
  }

  return [...variants]
    .filter((variant) => variant.length >= MIN_SEARCH_QUERY_LENGTH)
    .slice(0, MAX_SEARCH_VARIANTS);
};

/** Collapsed query as an IGDB slug candidate — "star field" → "starfield". */
export const toSearchSlugCandidate = (raw: string): string | null => {
  const collapsed = collapseSearchSpaces(raw);
  if (collapsed.length < MIN_SEARCH_QUERY_LENGTH) {
    return null;
  }
  return collapsed;
};

/**
 * Variants ordered for outbound search — collapsed/spacing-tolerant forms first
 * so API calls like "star field" still resolve titles such as "Starfield".
 */
export const prioritizeSearchQueryVariants = (raw: string): string[] => {
  const trimmed = sanitizeSearchQueryInput(raw);
  const collapsed = collapseSearchSpaces(trimmed);
  const all = buildSearchQueryVariants(raw);
  const ordered: string[] = [];

  if (collapsed.length >= MIN_SEARCH_QUERY_LENGTH) {
    ordered.push(collapsed);
  }
  if (trimmed.length >= MIN_SEARCH_QUERY_LENGTH && trimmed !== collapsed) {
    ordered.push(trimmed);
  }

  for (const variant of all) {
    if (!ordered.includes(variant)) {
      ordered.push(variant);
    }
  }

  return ordered.slice(0, MAX_SEARCH_VARIANTS);
};
