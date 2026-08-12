import { z } from "zod";

import type { RawgGameResult } from "@/types/rawg";

/**
 * Hybrid discovery score for “Top” style desks.
 *
 * Design goals:
 * - **Metacritic dominates** — critic signal is the anchor when present.
 * - **Community complements** — IGDB user rating is scaled by vote volume so tiny samples cannot spike the rank.
 * - **Recency & momentum** — release decay + IGDB “added” tail when available keep charts feeling current.
 *
 * Extend later with OpenCritic / Steam / news adapters behind the same input mapper pattern.
 */

export const hybridRankingInputSchema = z.object({
  metacritic: z.number().min(0).max(100).nullable().optional(),
  rating: z.number().min(0).max(5),
  ratings_count: z.number().min(0),
  released: z.string().nullable().optional(),
  added: z.number().min(0).optional(),
});

export type HybridRankingInput = z.infer<typeof hybridRankingInputSchema>;

/** Sum = 1 — tweak here as new signals are wired in */
export const HYBRID_WEIGHT_METACRITIC = 0.56;
export const HYBRID_WEIGHT_COMMUNITY = 0.17;
export const HYBRID_WEIGHT_RECENCY = 0.17;
export const HYBRID_WEIGHT_MOMENTUM = 0.1;

const RECENCY_HALF_LIFE_DAYS = 520;
const COMMUNITY_VOTE_CAP = 750;
const MOMENTUM_ADDED_CAP = 85_000;

export const rawgGameResultToHybridInput = (
  game: RawgGameResult,
): HybridRankingInput => ({
  metacritic:
    typeof game.metacritic === "number" && game.metacritic > 0
      ? game.metacritic
      : null,
  rating: game.rating,
  ratings_count: game.ratings_count,
  released: game.released ?? undefined,
  added: typeof game.added === "number" ? game.added : undefined,
});

const normalizedMetacritic = (input: HybridRankingInput): number => {
  const mc = input.metacritic;
  if (typeof mc === "number" && mc > 0) {
    return mc / 100;
  }
  return 0;
};

/** IGDB rating is 0–5; damp by log-scale vote trust toward ~COMMUNITY_VOTE_CAP reviews */
const normalizedCommunity = (input: HybridRankingInput): number => {
  const voteTrust = Math.min(
    1,
    Math.log10(input.ratings_count + 1) / Math.log10(COMMUNITY_VOTE_CAP),
  );
  return (input.rating / 5) * voteTrust;
};

const normalizedRecency = (input: HybridRankingInput): number => {
  if (!input.released) {
    return 0.32;
  }
  const ts = Date.parse(input.released);
  if (Number.isNaN(ts)) {
    return 0.32;
  }
  const days = Math.max(0, (Date.now() - ts) / 86_400_000);
  return Math.exp(-days / RECENCY_HALF_LIFE_DAYS);
};

const normalizedMomentum = (input: HybridRankingInput): number => {
  const added = input.added;
  if (typeof added === "number" && added > 0) {
    return Math.min(1, Math.log1p(added) / Math.log1p(MOMENTUM_ADDED_CAP));
  }
  return 0.34;
};

export const computeHybridDiscoveryScoreParsed = (
  input: HybridRankingInput,
): number =>
  HYBRID_WEIGHT_METACRITIC * normalizedMetacritic(input) +
  HYBRID_WEIGHT_COMMUNITY * normalizedCommunity(input) +
  HYBRID_WEIGHT_RECENCY * normalizedRecency(input) +
  HYBRID_WEIGHT_MOMENTUM * normalizedMomentum(input);

/** Validates unknown payloads (API drift); invalid rows score 0 */
export const computeHybridDiscoveryScore = (raw: unknown): number => {
  const parsed = hybridRankingInputSchema.safeParse(raw);
  if (!parsed.success) {
    return 0;
  }
  return computeHybridDiscoveryScoreParsed(parsed.data);
};

export const compareHybridDiscoveryScore = (
  a: RawgGameResult,
  b: RawgGameResult,
): number => {
  const sb = computeHybridDiscoveryScore(rawgGameResultToHybridInput(b));
  const sa = computeHybridDiscoveryScore(rawgGameResultToHybridInput(a));
  if (sb !== sa) {
    return sb - sa;
  }
  return b.id - a.id;
};

/** Stable sort: hybrid score desc, then IGDB id desc as tie-break */
export const sortGamesByHybridDiscoveryScore = (
  games: readonly RawgGameResult[],
): RawgGameResult[] => [...games].sort(compareHybridDiscoveryScore);
