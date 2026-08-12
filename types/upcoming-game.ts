export type UpcomingGameCard = {
  id: string;
  slug: string;
  title: string;
  coverSrc: string;
  coverAlt: string;
  href: string;
  /** Localized release date (or TBA). */
  releaseLabel: string;
};
