export type TrendingGameCard = {
  id: string;
  title: string;
  coverSrc: string;
  coverAlt: string;
  /** Preformatted rating line (e.g. from RAWG or fallback copy). */
  metricLabel: string;
};
