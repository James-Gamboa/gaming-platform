import {
  collapseSearchSpaces,
  normalizeSearchText,
  tokenizeSearchQuery,
} from "@/lib/search/normalize-search-query";

const isSubsequence = (haystack: string, needle: string): boolean => {
  if (needle.length === 0) {
    return true;
  }
  let needleIndex = 0;
  for (let i = 0; i < haystack.length; i += 1) {
    if (haystack[i] === needle[needleIndex]) {
      needleIndex += 1;
      if (needleIndex === needle.length) {
        return true;
      }
    }
  }
  return false;
};

const levenshtein = (a: string, b: string): number => {
  if (a === b) {
    return 0;
  }
  if (a.length === 0) {
    return b.length;
  }
  if (b.length === 0) {
    return a.length;
  }

  const row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const temp = row[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return row[b.length] ?? 0;
};

const tokensAppearInOrder = (haystack: string, tokens: string[]): boolean => {
  let cursor = 0;
  for (const token of tokens) {
    const index = haystack.indexOf(token, cursor);
    if (index < 0) {
      return false;
    }
    cursor = index + token.length;
  }
  return true;
};

const tokenMatchesText = (text: string, token: string): boolean => {
  if (text.includes(token)) {
    return true;
  }
  if (token.length >= 2 && isSubsequence(text, token)) {
    return true;
  }
  if (token.length < 3) {
    return false;
  }

  const words = text.split(" ").filter((word) => word.length > 0);
  for (const word of words) {
    if (word.includes(token)) {
      return true;
    }
    const maxDistance = token.length <= 5 ? 1 : 2;
    if (levenshtein(word, token) <= maxDistance) {
      return true;
    }
  }

  const collapsedWord = text.replace(/\s+/g, "");
  if (collapsedWord.includes(token)) {
    return true;
  }

  const maxCollapsedDistance = token.length <= 6 ? 2 : 3;
  return (
    levenshtein(
      collapsedWord.slice(0, Math.min(collapsedWord.length, 48)),
      token,
    ) <= maxCollapsedDistance
  );
};

const scoreCollapsedMatch = (
  collapsedText: string,
  collapsedQuery: string,
): number => {
  if (!collapsedText || !collapsedQuery) {
    return 0;
  }

  if (collapsedText === collapsedQuery) {
    return 960;
  }

  if (collapsedText.startsWith(collapsedQuery)) {
    return 880 + collapsedQuery.length;
  }

  if (collapsedText.includes(collapsedQuery)) {
    return 780 + collapsedQuery.length;
  }

  const maxDistance =
    collapsedQuery.length <= 6 ? 1 : collapsedQuery.length <= 10 ? 2 : 3;

  if (
    Math.abs(collapsedText.length - collapsedQuery.length) <= maxDistance + 2 &&
    levenshtein(collapsedText, collapsedQuery) <= maxDistance
  ) {
    return 520;
  }

  if (isSubsequence(collapsedText, collapsedQuery)) {
    return 420;
  }

  return 0;
};

/**
 * Scores how well `text` matches a user query (case/spacing/typo tolerant).
 * Returns 0 only when there is no reasonable match.
 */
export const scoreFuzzyMatch = (text: string, query: string): number => {
  const normalizedText = normalizeSearchText(text);
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedText || !normalizedQuery) {
    return 0;
  }

  const collapsedText = collapseSearchSpaces(text);
  const collapsedQuery = collapseSearchSpaces(query);
  const collapsedScore = scoreCollapsedMatch(collapsedText, collapsedQuery);
  if (collapsedScore > 0) {
    return collapsedScore;
  }

  const tokens = tokenizeSearchQuery(query);
  if (tokens.length === 0) {
    return 0;
  }

  if (normalizedText === normalizedQuery) {
    return 1000;
  }

  if (normalizedText.startsWith(normalizedQuery)) {
    return 900 + normalizedQuery.length;
  }

  if (normalizedText.includes(normalizedQuery)) {
    return 800 + normalizedQuery.length;
  }

  if (tokens.length > 1) {
    const joinedTokens = tokens.join("");
    if (collapsedText.includes(joinedTokens)) {
      return 720 + joinedTokens.length;
    }
    if (tokensAppearInOrder(collapsedText, tokens)) {
      return 680 + joinedTokens.length;
    }
    if (tokensAppearInOrder(normalizedText, tokens)) {
      return 640 + joinedTokens.length;
    }
  }

  let score = 0;
  let cursor = 0;
  let matchedTokens = 0;

  for (const token of tokens) {
    const index = normalizedText.indexOf(token, cursor);
    if (index >= 0) {
      score += 120 + token.length * 8;
      if (index === cursor) {
        score += 24;
      }
      cursor = index + token.length;
      matchedTokens += 1;
      continue;
    }

    const collapsedIndex = collapsedText.indexOf(token, 0);
    if (collapsedIndex >= 0) {
      score += 100 + token.length * 6;
      matchedTokens += 1;
      continue;
    }

    if (tokenMatchesText(normalizedText, token)) {
      score += 70 + token.length * 4;
      matchedTokens += 1;
      continue;
    }

    if (tokenMatchesText(collapsedText, token)) {
      score += 60 + token.length * 4;
      matchedTokens += 1;
    }
  }

  if (matchedTokens === 0) {
    return 0;
  }

  if (matchedTokens < tokens.length) {
    score = Math.max(80, Math.floor(score * 0.85));
  }

  if (tokens.length > 1 && normalizedText.includes(tokens.join(" "))) {
    score += 80;
  }

  const firstToken = tokens[0];
  if (firstToken && normalizedText.startsWith(firstToken)) {
    score += 40;
  }

  return score;
};

export type FuzzyRankOptions = {
  /**
   * When true, every item is kept and only sorted (use for IGDB search hits
   * so API results are never dropped by post-filtering).
   */
  preserveAll?: boolean;
  /** Minimum score to include when `preserveAll` is false. */
  minScore?: number;
};

export const rankByFuzzyMatch = <T>(
  items: T[],
  query: string,
  getLabel: (item: T) => string,
  options: FuzzyRankOptions = {},
): T[] => {
  const { preserveAll = false, minScore = 1 } = options;

  const scored = items.map((item, index) => {
    const rawScore = scoreFuzzyMatch(getLabel(item), query);
    const score = preserveAll && rawScore === 0 ? 100 : rawScore;
    return {
      item,
      index,
      score,
    };
  });

  const filtered = preserveAll
    ? scored
    : scored.filter((entry) => entry.score >= minScore);

  return filtered
    .toSorted((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return a.index - b.index;
    })
    .map((entry) => entry.item);
};

/** Labels for games: title + slug words improve spaced/partial matches. */
export const gameSearchLabel = (name: string, slug: string): string => {
  const slugWords = slug.replace(/-/g, " ");
  if (slugWords === normalizeSearchText(name)) {
    return name;
  }
  return `${name} ${slugWords}`;
};

const API_HIT_BASELINE_SCORE = 400;

/**
 * Ranks catalog games for search — fuzzy relevance first, popularity as tie-breaker.
 * IGDB hits with weak fuzzy scores are kept (baseline) so API matches are never dropped.
 */
export const rankGamesForSearch = <T extends { name: string; slug: string }>(
  games: T[],
  query: string,
  getPopularity: (game: T) => number = () => 0,
): T[] => {
  const scored = games.map((game, index) => {
    const label = gameSearchLabel(game.name, game.slug);
    const fuzzy = scoreFuzzyMatch(label, query);
    const popularity = getPopularity(game);
    const score =
      fuzzy > 0
        ? fuzzy * 10_000 + popularity
        : API_HIT_BASELINE_SCORE + popularity;

    return { game, index, score, fuzzy };
  });

  return scored
    .toSorted((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return a.index - b.index;
    })
    .map((entry) => entry.game);
};

/** Best fuzzy score in a batch — used to decide whether to run fallback fetches. */
export const bestFuzzyMatchScore = <T extends { name: string; slug: string }>(
  games: T[],
  query: string,
): number => {
  let best = 0;
  for (const game of games) {
    const score = scoreFuzzyMatch(gameSearchLabel(game.name, game.slug), query);
    if (score > best) {
      best = score;
    }
  }
  return best;
};
