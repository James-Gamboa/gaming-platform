export type TrendingGameCard = {
  id: string;
  slug: string;
  title: string;
  coverSrc: string;
  coverAlt: string;
  href: string;
  /** Preformatted rating line (e.g. from RAWG or fallback copy). */
  metricLabel: string;
};
