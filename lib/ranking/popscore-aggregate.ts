/**
 * Pure PopScore aggregation (no I/O) so it can be exercised without the IGDB client.
 * popularity_type ids: 1 = IGDB visits, 2 = want to play, 3 = playing.
 */
export type PopScoreMode = "released" | "upcoming";

/** Weighted PopScore per game plus the ids whose chunk was fetched successfully. */
export type PopScoreCoverage = {
  scores: ReadonlyMap<number, number>;
  /** Ids covered by a successful chunk. Covered ids without a row have a known 0. */
  coveredIds: ReadonlySet<number>;
};

/** Weight per popularity_type. Unreleased games lean on "want to play". */
const WEIGHTS: Record<PopScoreMode, Record<number, number>> = {
  released: { 1: 1, 2: 1, 3: 2 },
  upcoming: { 1: 1, 2: 3, 3: 0 },
};

type PopularityPrimitiveRow = {
  game_id: number;
  popularity_type: number;
  value: number;
};

const isPopularityRow = (row: unknown): row is PopularityPrimitiveRow => {
  if (typeof row !== "object" || row === null) {
    return false;
  }
  const candidate = row as Record<string, unknown>;
  return (
    typeof candidate.game_id === "number" &&
    typeof candidate.popularity_type === "number" &&
    typeof candidate.value === "number" &&
    Number.isFinite(candidate.value)
  );
};

/**
 * Adds the weighted value of every valid row to `scores`. Non-array payloads and
 * malformed rows are ignored; this never throws.
 */
export const accumulatePopScoreRows = (
  scores: Map<number, number>,
  rows: unknown,
  mode: PopScoreMode,
): void => {
  if (!Array.isArray(rows)) {
    return;
  }
  const weights = WEIGHTS[mode];
  for (const row of rows) {
    if (!isPopularityRow(row)) {
      continue;
    }
    const weight = weights[row.popularity_type] ?? 0;
    if (weight <= 0) {
      continue;
    }
    scores.set(row.game_id, (scores.get(row.game_id) ?? 0) + weight * row.value);
  }
};
