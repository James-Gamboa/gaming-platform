export type GamingNewsArticle = {
  id: string;
  title: string;
  excerpt: string;
  sourceLabel: string;
  publishedAt: string;
  href: string;
  /** Image URLs parsed from Steam news HTML / BBCode when present. */
  imageGallery?: string[];
};
