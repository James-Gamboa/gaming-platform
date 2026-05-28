import type { Locale } from "@/lang/locales";

/** HowLongToBeat-style buckets derived from RAWG community average hours. */
export type PlaytimeEstimateBucket = {
  key: "main" | "extras" | "completionist" | "average";
  hours: number;
  labelKey: "main" | "extras" | "completionist" | "average";
};

export type PlaytimeEstimates = {
  /** Source average from RAWG (`playtime` field), in hours. */
  sourceAverageHours: number;
  buckets: PlaytimeEstimateBucket[];
  hasData: boolean;
};

const MAIN_RATIO = 0.72;
const EXTRAS_RATIO = 1.15;
const COMPLETIONIST_RATIO = 1.68;

const roundHours = (value: number): number =>
  value < 1 ? Math.max(1, Math.round(value)) : Math.round(value);

/**
 * Estimates HLTB-style durations from RAWG's community-reported average.
 * RAWG does not expose per-mode playtimes; ratios follow common catalog patterns.
 */
export const buildPlaytimeEstimates = (
  averageHours: number,
): PlaytimeEstimates => {
  if (!Number.isFinite(averageHours) || averageHours <= 0) {
    return {
      sourceAverageHours: 0,
      hasData: false,
      buckets: [],
    };
  }

  const main = roundHours(averageHours * MAIN_RATIO);
  const extras = roundHours(averageHours * EXTRAS_RATIO);
  const completionist = roundHours(averageHours * COMPLETIONIST_RATIO);
  const average = roundHours(averageHours);

  return {
    sourceAverageHours: averageHours,
    hasData: true,
    buckets: [
      { key: "main", hours: main, labelKey: "main" },
      { key: "extras", hours: extras, labelKey: "extras" },
      { key: "completionist", hours: completionist, labelKey: "completionist" },
      { key: "average", hours: average, labelKey: "average" },
    ],
  };
};

export const formatPlaytimeHours = (
  hours: number,
  locale: Locale,
): string => {
  if (hours <= 0) {
    return "—";
  }
  if (locale === "es") {
    return hours === 1 ? "1 h" : `${hours} h`;
  }
  return hours === 1 ? "1 hr" : `${hours} hrs`;
};

export type PlaytimeBand = "short" | "medium" | "long";

/** Matches explore filter buckets against RAWG average hours when present. */
export const matchesPlaytimeBand = (
  hours: number | undefined,
  band: PlaytimeBand,
): boolean => {
  if (!hours || hours <= 0) {
    return false;
  }
  if (band === "short") {
    return hours <= 12;
  }
  if (band === "medium") {
    return hours > 12 && hours <= 35;
  }
  return hours > 35;
};

export const playtimeBandFromHours = (
  hours: number,
): PlaytimeBand | null => {
  if (hours <= 0) {
    return null;
  }
  if (hours <= 12) {
    return "short";
  }
  if (hours <= 35) {
    return "medium";
  }
  return "long";
};
