export const HUB_DESK_SLUGS = [
  "reviews",
  "trending",
  "upcoming",
  "esports",
  "guides",
  "topGames",
  "releases",
  "community",
] as const;

export type HubDeskSlug = (typeof HUB_DESK_SLUGS)[number];

export const isHubDeskSlug = (value: string): value is HubDeskSlug =>
  (HUB_DESK_SLUGS as readonly string[]).includes(value);
