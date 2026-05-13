import type { GamingNewsArticle } from "@/types/gaming-news";

/** Public Steam CDN header art (works for any app id). */
export const steamAppHeaderImageUrl = (appId: number): string =>
  `https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/header.jpg`;

const parseSteamAppIdFromArticleId = (id: string): number | undefined => {
  const m = /^(\d+)-/.exec(id);
  if (!m) {
    return undefined;
  }
  const n = Number.parseInt(m[1], 10);
  if (!Number.isFinite(n) || n <= 0) {
    return undefined;
  }
  return n;
};

/**
 * Image URLs for carousels: embedded gallery first, then Steam app header when
 * the item comes from GetNewsForApp (id is `{appId}-{gid}`) so external-link
 * posts still show the game’s artwork.
 */
export const getArticleImageGalleryUrls = (
  article: GamingNewsArticle,
): string[] => {
  const gallery = article.imageGallery?.filter((u) => u && u.trim().length > 0) ?? [];
  if (gallery.length > 0) {
    return [...new Set(gallery)];
  }
  const appId =
    article.steamAppId ??
    parseSteamAppIdFromArticleId(article.id);
  if (appId != null) {
    return [steamAppHeaderImageUrl(appId)];
  }
  return [];
};
