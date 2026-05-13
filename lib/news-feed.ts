import type { GamingNewsArticle } from "@/types/gaming-news";

export type NewsFeedCategory = "all" | "updates" | "community";

export const parseNewsCategory = (
  value: string | string[] | undefined,
): NewsFeedCategory => {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === "updates" || raw === "community") {
    return raw;
  }
  return "all";
};

export const parseNewsQuery = (
  value: string | string[] | undefined,
): string => {
  const raw = Array.isArray(value) ? value[0] : value;
  return typeof raw === "string" ? raw : "";
};

export const parseNewsPageNumber = (
  value: string | string[] | undefined,
): number => {
  const raw = Array.isArray(value) ? value[0] : value;
  const n = raw ? Number.parseInt(raw, 10) : 1;
  if (!Number.isFinite(n) || n < 1) {
    return 1;
  }
  return n;
};

export const filterNewsArticles = (
  articles: GamingNewsArticle[],
  params: { query: string; category: NewsFeedCategory },
): GamingNewsArticle[] => {
  let next = articles;
  const q = params.query.trim().toLowerCase();
  if (q.length > 0) {
    next = next.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.sourceLabel.toLowerCase().includes(q),
    );
  }
  if (params.category === "updates") {
    next = next.filter((a) =>
      /update|patch|build|hotfix|notes/i.test(`${a.title} ${a.excerpt}`),
    );
  }
  if (params.category === "community") {
    next = next.filter((a) =>
      /community|workshop|event|tournament|cosmetic/i.test(
        `${a.title} ${a.excerpt}`,
      ),
    );
  }
  return next;
};
