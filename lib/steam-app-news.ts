import "server-only";

import type { GamingNewsArticle } from "@/types/gaming-news";

/**
 * Steam Web API — public app news (no API key for this interface in typical usage).
 * @see https://partner.steamgames.com/doc/webapi/ISteamNews
 *
 * Alternatives for richer feeds: GameHypes API, APITube gaming news, Steam partner APIs with keys.
 */
const STEAM_NEWS_ENDPOINT =
  "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/";

type SteamNewsResponse = {
  appnews?: {
    newsitems: Array<{
      gid: string;
      title: string;
      url: string;
      author: string;
      contents: string;
      feedlabel: string;
      feedname: string;
      date: number;
    }>;
  };
};

const stripHtml = (value: string) =>
  value
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const normalizeMediaUrl = (raw: string): string | null => {
  const u = raw.trim();
  if (!u) {
    return null;
  }
  if (u.startsWith("//")) {
    return `https:${u}`;
  }
  if (u.startsWith("https://") || u.startsWith("http://")) {
    return u;
  }
  return null;
};

const extractUrlsFromPlaintext = (text: string): string[] => {
  const found: string[] = [];
  const re =
    /\b(https?:\/\/[^\s<>"']+\.(?:jpg|jpeg|png|webp|gif))(?:\?[^\s<>"']*)?\b/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null && found.length < 12) {
    const n = normalizeMediaUrl(m[1]);
    if (n) {
      found.push(n);
    }
  }
  return found;
};

const extractImageGalleryFromContents = (contents: string): string[] => {
  const found: string[] = [];
  const push = (candidate: string) => {
    const n = normalizeMediaUrl(candidate);
    if (n) {
      found.push(n);
    }
  };

  const imgTag = /<img[^>]+src=["']([^"']+)["']/gi;
  let m: RegExpExecArray | null;
  while ((m = imgTag.exec(contents)) !== null && found.length < 12) {
    push(m[1]);
  }

  const bbImg = /\[img\]([^\]]+?)\[\/img\]/gi;
  while ((m = bbImg.exec(contents)) !== null && found.length < 12) {
    push(m[1]);
  }

  for (const u of extractUrlsFromPlaintext(contents)) {
    if (found.length >= 12) {
      break;
    }
    push(u);
  }

  return [...new Set(found)];
};

export const fetchSteamAppNewsArticles = async (params: {
  appId: number;
  count?: number;
}): Promise<GamingNewsArticle[]> => {
  const { appId, count = 6 } = params;

  if (!Number.isFinite(appId) || appId <= 0) {
    return [];
  }

  const url = new URL(STEAM_NEWS_ENDPOINT);
  url.searchParams.set("appid", String(appId));
  url.searchParams.set("count", String(count));
  url.searchParams.set("maxlength", "4000");
  url.searchParams.set("format", "json");

  try {
    const response = await fetch(url.toString(), {
      headers: { Accept: "application/json" },
      next: { revalidate: 1800 },
    });

    if (!response.ok) {
      return [];
    }

    const data = (await response.json()) as SteamNewsResponse;
    const items = data.appnews?.newsitems ?? [];

    return items.map((item) => {
      const gallery = extractImageGalleryFromContents(item.contents);
      return {
        id: `${appId}-${item.gid}`,
        title: item.title,
        excerpt: stripHtml(item.contents).slice(0, 240),
        sourceLabel: item.feedlabel || item.feedname || "Steam",
        publishedAt: new Date(item.date * 1000).toISOString(),
        href: item.url,
        steamAppId: appId,
        ...(gallery.length > 0 ? { imageGallery: gallery } : {}),
      };
    });
  } catch {
    return [];
  }
};

/** Curated Steam app IDs for a multi-title editorial feed (no keys required). */
export const DEFAULT_STEAM_NEWS_APP_IDS = [
  730, 570, 1091500, 1245620, 1174180, 440,
] as const;

export const fetchMergedSteamAppNewsArticles = async (params: {
  appIds: readonly number[];
  perApp?: number;
  maxItems?: number;
}): Promise<GamingNewsArticle[]> => {
  const { appIds, perApp = 5, maxItems = 36 } = params;
  const batches = await Promise.all(
    appIds.map((appId) => fetchSteamAppNewsArticles({ appId, count: perApp })),
  );
  const merged = batches
    .flat()
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
  return merged.slice(0, maxItems);
};
