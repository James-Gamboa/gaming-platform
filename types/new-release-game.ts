export type NewReleaseStatusChip =
  | "new"
  | "trending"
  | "mostPlayed"
  | "justReleased"
  | "availableToday"
  | "comingSoon";

export type NewReleaseCardLayout = "featured" | "tall" | "wide" | "standard";

export type NewReleaseGameCard = {
  id: string;
  title: string;
  href: string;
  coverSrc: string;
  coverAlt: string;
  genres: string[];
  released: string | null;
  releasedLabel: string;
  metacritic: number | null;
  playtimeHours: number;
  rating: number;
  ratingsCount: number;
  ratingsCountLabel: string;
  statusChip: NewReleaseStatusChip;
  layout: NewReleaseCardLayout;
};
