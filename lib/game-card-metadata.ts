import {
  buildPlaytimeEstimates,
  formatPlaytimeHours,
  type PlaytimeEstimateBucket,
} from "@/lib/playtime-estimates";
import type { Locale } from "@/lang/locales";
import type { RawgGameResult } from "@/types/rawg";

export type GameCardMetricKind = "metacritic" | "playtime" | "community";

export type GameCardPlaytimeChip = {
  key: Exclude<PlaytimeEstimateBucket["key"], "average">;
  hours: number;
};

export type ResolvedGameCardMetadata = {
  kind: GameCardMetricKind;
  metacritic: number | null;
  playtimeChips: GameCardPlaytimeChip[];
  communityRating: number | null;
  communityRatingsCount: number;
  addedCount: number | null;
};

const toPlaytimeChips = (
  buckets: PlaytimeEstimateBucket[],
): GameCardPlaytimeChip[] =>
  buckets
    .filter(
      (
        bucket,
      ): bucket is PlaytimeEstimateBucket & {
        key: GameCardPlaytimeChip["key"];
      } =>
        bucket.key === "main" ||
        bucket.key === "extras" ||
        bucket.key === "completionist",
    )
    .map((bucket) => ({ key: bucket.key, hours: bucket.hours }));

export const resolveGameCardMetadata = (
  game: Pick<
    RawgGameResult,
    "metacritic" | "playtime" | "rating" | "ratings_count" | "added"
  >,
): ResolvedGameCardMetadata => {
  const metacritic =
    typeof game.metacritic === "number" && game.metacritic > 0
      ? game.metacritic
      : null;

  const estimates = buildPlaytimeEstimates(game.playtime ?? 0);
  const playtimeChips = estimates.hasData
    ? toPlaytimeChips(estimates.buckets)
    : [];

  const communityRating = game.rating > 0 ? game.rating : null;
  const communityRatingsCount = game.ratings_count ?? 0;
  const addedCount =
    typeof game.added === "number" && game.added > 0 ? game.added : null;

  let kind: GameCardMetricKind = "community";
  if (metacritic) {
    kind = "metacritic";
  } else if (playtimeChips.length > 0) {
    kind = "playtime";
  }

  return {
    kind,
    metacritic,
    playtimeChips,
    communityRating,
    communityRatingsCount,
    addedCount,
  };
};

export type GameCardMetricsCopy = {
  metacritic: string;
  playtimeMain: string;
  playtimeExtras: string;
  playtimeCompletionist: string;
  community: string;
};

const playtimeLabelForKey = (
  key: GameCardPlaytimeChip["key"],
  copy: GameCardMetricsCopy,
): string => {
  if (key === "main") {
    return copy.playtimeMain;
  }
  if (key === "extras") {
    return copy.playtimeExtras;
  }
  return copy.playtimeCompletionist;
};

export const formatTrendingCardMetric = (
  game: Pick<
    RawgGameResult,
    "metacritic" | "playtime" | "rating" | "ratings_count" | "added"
  >,
  locale: Locale,
  copy: GameCardMetricsCopy,
): string => {
  const meta = resolveGameCardMetadata(game);

  if (meta.kind === "metacritic" && meta.metacritic) {
    return String(meta.metacritic);
  }

  if (meta.kind === "playtime" && meta.playtimeChips.length > 0) {
    return meta.playtimeChips
      .map(
        (chip) =>
          `${playtimeLabelForKey(chip.key, copy)} ${formatPlaytimeHours(chip.hours, locale)}`,
      )
      .join(" · ");
  }

  return meta.communityRating?.toFixed(1) ?? "—";
};
