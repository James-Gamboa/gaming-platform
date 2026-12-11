import "server-only";

import { igdbRequest } from "@/lib/igdb/igdb-fetch";
import {
  accumulatePopScoreRows,
  type PopScoreCoverage,
  type PopScoreMode,
} from "@/lib/ranking/popscore-aggregate";

export type { PopScoreCoverage, PopScoreMode };

/**
 * Each game yields up to 3 rows and a request returns at most 500 rows,
 * so 150 ids per chunk keeps every chunk within the row limit.
 */
const IDS_PER_CHUNK = 150;
const POPSCORE_REVALIDATE_SECONDS = 900;
/** Per-request budget: PopScore is an enhancement and must not stall the rails. */
const POPSCORE_REQUEST_TIMEOUT_MS = 3_000;

/** Rows of one chunk, or `null` when the chunk failed (as opposed to being empty). */
const fetchChunk = async (ids: number[]): Promise<unknown[] | null> => {
  const body = `fields game_id,popularity_type,value; where game_id = (${ids.join(",")}) & popularity_type = (1,2,3); limit 500;`;
  try {
    const rows = await igdbRequest<unknown>(
      "popularity_primitives",
      body,
      POPSCORE_REVALIDATE_SECONDS,
      { timeoutMs: POPSCORE_REQUEST_TIMEOUT_MS, maxAttempts: 1 },
    );
    return Array.isArray(rows) ? rows : null;
  } catch {
    return null;
  }
};

/**
 * Weighted PopScore per IGDB game id, plus which ids were actually covered by a
 * successful chunk. Ids in failed chunks are not covered, so ranking can score them
 * on the IGDB fields alone instead of treating them as unpopular.
 */
export const fetchIgdbPopScores = async (
  gameIds: readonly number[],
  mode: PopScoreMode = "released",
): Promise<PopScoreCoverage> => {
  const scores = new Map<number, number>();
  const coveredIds = new Set<number>();
  const ids = [...new Set(gameIds)].filter((id) => Number.isFinite(id) && id > 0);
  if (ids.length === 0) {
    return { scores, coveredIds };
  }

  const chunks: number[][] = [];
  for (let i = 0; i < ids.length; i += IDS_PER_CHUNK) {
    chunks.push(ids.slice(i, i + IDS_PER_CHUNK));
  }

  const results = await Promise.all(chunks.map(fetchChunk));
  results.forEach((rows, index) => {
    if (rows === null) {
      return;
    }
    for (const id of chunks[index]) {
      coveredIds.add(id);
    }
    accumulatePopScoreRows(scores, rows, mode);
  });
  return { scores, coveredIds };
};
