import type { PopScoreCoverage } from "@/lib/ranking/popscore-aggregate";
import type { RawgGameResult } from "@/types/rawg";

/**
 * Relevance score for home rails (pure, no I/O).
 *
 * Every signal is log-scaled and capped to [0, 1] so a single huge number cannot
 * dominate, then combined with fixed weights (sum = 1):
 * - PopScore (IGDB popularity primitives) 0.40
 * - hypes 0.20, follows 0.15
 * - total_rating_count 0.20, aggregated_rating_count (critic coverage) 0.05
 *
 * When PopScore is unavailable (`undefined`), the remaining weights are
 * renormalised so the score stays on the same 0..1 scale.
 */
export const RELEVANCE_WEIGHTS = {
  popScore: 0.4,
  hypes: 0.2,
  follows: 0.15,
  ratingCount: 0.2,
  criticCount: 0.05,
} as const;

/** Value at which each signal saturates at 1. */
export const RELEVANCE_CAPS = {
  popScore: 5_000,
  hypes: 150,
  follows: 1_500,
  ratingCount: 1_500,
  criticCount: 50,
} as const;

const logScaled = (value: number | null | undefined, cap: number): number => {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return 0;
  }
  return Math.min(1, Math.log1p(value) / Math.log1p(cap));
};

export const relevanceScore = (
  game: Pick<RawgGameResult, "signals">,
  popScore?: number,
): number => {
  const s = game.signals;
  const fields =
    RELEVANCE_WEIGHTS.hypes * logScaled(s?.hypes, RELEVANCE_CAPS.hypes) +
    RELEVANCE_WEIGHTS.follows * logScaled(s?.follows, RELEVANCE_CAPS.follows) +
    RELEVANCE_WEIGHTS.ratingCount *
      logScaled(s?.ratingCount, RELEVANCE_CAPS.ratingCount) +
    RELEVANCE_WEIGHTS.criticCount *
      logScaled(s?.criticCount, RELEVANCE_CAPS.criticCount);

  if (popScore === undefined) {
    return fields / (1 - RELEVANCE_WEIGHTS.popScore);
  }
  return (
    fields +
    RELEVANCE_WEIGHTS.popScore * logScaled(popScore, RELEVANCE_CAPS.popScore)
  );
};

export type RankByRelevanceOptions = {
  /** Games scoring below this are dropped (unless needed to reach `minResults`). */
  minScore: number;
  /** If fewer survive the floor, the next best games fill up to this count. */
  minResults: number;
};

/**
 * Sorts by relevance (desc) and applies a floor. When too few games pass, the floor
 * relaxes and the next best fill the list. Ties keep the input order (stable).
 */
export const rankByRelevance = (
  games: readonly RawgGameResult[],
  pop: PopScoreCoverage | undefined,
  options: RankByRelevanceOptions,
): RawgGameResult[] => {
  const scored = games
    .map((game, index) => ({
      game,
      index,
      /**
       * Covered ids without a row have a known 0. Unknown ids (failed chunk, timeout,
       * no PopScore at all) use the renormalised field-only weights.
       */
      score: relevanceScore(
        game,
        pop?.coveredIds.has(game.id) ? (pop.scores.get(game.id) ?? 0) : undefined,
      ),
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index);

  const passing = scored.filter((item) => item.score >= options.minScore);
  const kept =
    passing.length >= options.minResults
      ? passing
      : scored.slice(0, Math.max(options.minResults, passing.length));
  return kept.map((item) => item.game);
};
