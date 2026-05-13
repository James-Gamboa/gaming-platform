import type { HubDeskSlug } from "@/types/hub-desk";

export const EXPLORE_DESK_VALUES = [
  "trends",
  "esports",
  "top-games",
  "new-releases",
  "community",
] as const;

export type ExploreDesk = (typeof EXPLORE_DESK_VALUES)[number];

const isExploreDesk = (value: string): value is ExploreDesk =>
  (EXPLORE_DESK_VALUES as readonly string[]).includes(value);

export const DEFAULT_EXPLORE_DESK: ExploreDesk = "trends";

export const parseExploreDesk = (
  value: string | string[] | undefined,
): ExploreDesk => {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw && isExploreDesk(raw)) {
    return raw;
  }
  return DEFAULT_EXPLORE_DESK;
};

/** Maps consolidated explore URL desks to existing RAWG hub query keys. */
export const exploreDeskToHubSlug = (desk: ExploreDesk): HubDeskSlug => {
  if (desk === "trends") {
    return "trending";
  }
  if (desk === "esports") {
    return "esports";
  }
  if (desk === "top-games") {
    return "topGames";
  }
  if (desk === "new-releases") {
    return "releases";
  }
  return "community";
};
