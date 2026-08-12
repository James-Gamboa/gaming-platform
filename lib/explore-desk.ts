import type { HubDeskSlug } from "@/types/hub-desk";

export const EXPLORE_DESK_VALUES = [
  "trends",
  "top-games",
  "new-releases",
] as const;

export type ExploreDesk = (typeof EXPLORE_DESK_VALUES)[number];

const LEGACY_DESK_ALIASES: Record<string, ExploreDesk> = {
  esports: "trends",
  community: "trends",
  guides: "top-games",
  reviews: "top-games",
  upcoming: "new-releases",
  releases: "new-releases",
  trending: "trends",
};

const isExploreDesk = (value: string): value is ExploreDesk =>
  (EXPLORE_DESK_VALUES as readonly string[]).includes(value);

export const DEFAULT_EXPLORE_DESK: ExploreDesk = "trends";

export const parseExploreDesk = (
  value: string | string[] | undefined,
): ExploreDesk => {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) {
    return DEFAULT_EXPLORE_DESK;
  }
  if (isExploreDesk(raw)) {
    return raw;
  }
  return LEGACY_DESK_ALIASES[raw] ?? DEFAULT_EXPLORE_DESK;
};

/** Maps explore URL desks to hub catalog query keys. */
export const exploreDeskToHubSlug = (desk: ExploreDesk): HubDeskSlug => {
  if (desk === "top-games") {
    return "topGames";
  }
  if (desk === "new-releases") {
    return "releases";
  }
  return "trending";
};
