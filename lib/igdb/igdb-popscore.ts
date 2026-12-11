import "server-only";

import { igdbRequest } from "@/lib/igdb/igdb-fetch";

/**
 * IGDB PopScore primitives. popularity_type ids: 1 = IGDB visits, 2 = want to play,
 * 3 = playing.
 * @see https://api-docs.igdb.com/#popularity-primitive
 */
type PopularityPrimitiveRow = {
  game_id?: number;
  popularity_type?: number;
  value?: number;
};

export type PopScoreMode = "released" | "upcoming";

/** Weight per popularity_type. Unreleased games lean on "want to play". */
const WEIGHTS: Record<PopScoreMode, Record<number, number>> = {
  released: { 1: 1, 2: 1, 3: 2 },
  upcoming: { 1: 1, 2: 3, 3: 0 },
};

/**
 * Each game yields up to 3 rows and a request returns at most 500 rows,
 * so 150 ids per chunk keeps every chunk within the row limit.
 */
const IDS_PER_CHUNK = 150;
const POPSCORE_REVALIDATE_SECONDS = 900;

const fetchChunk = async (
  ids: number[],
): Promise<PopularityPrimitiveRow[]> => {
  const body = `fields game_id,popularity_type,value; where game_id = (${ids.join(",")}) & popularity_type = (1,2,3); limit 500;`;
  try {
    return (
      (await igdbRequest<PopularityPrimitiveRow[]>(
        "popularity_primitives",
        body,
        POPSCORE_REVALIDATE_SECONDS,
      )) ?? []
    );
  } catch {
    return [];
  }
};

/**
 * Weighted PopScore per IGDB game id. Any failure yields an empty map, so ranking
 * falls back to the IGDB fields alone.
 */
export const fetchIgdbPopScores = async (
  gameIds: readonly number[],
  mode: PopScoreMode = "released",
): Promise<Map<number, number>> => {
  const scores = new Map<number, number>();
  const ids = [...new Set(gameIds)].filter((id) => Number.isFinite(id) && id > 0);
  if (ids.length === 0) {
    return scores;
  }

  const chunks: number[][] = [];
  for (let i = 0; i < ids.length; i += IDS_PER_CHUNK) {
    chunks.push(ids.slice(i, i + IDS_PER_CHUNK));
  }

  const rows = (await Promise.all(chunks.map(fetchChunk))).flat();
  const weights = WEIGHTS[mode];
  for (const row of rows) {
    if (
      typeof row.game_id !== "number" ||
      typeof row.popularity_type !== "number" ||
      typeof row.value !== "number" ||
      !Number.isFinite(row.value)
    ) {
      continue;
    }
    const weight = weights[row.popularity_type] ?? 0;
    if (weight <= 0) {
      continue;
    }
    scores.set(row.game_id, (scores.get(row.game_id) ?? 0) + weight * row.value);
  }
  return scores;
};
