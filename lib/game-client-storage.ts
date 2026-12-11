export type StoredGameRef = {
  id: number;
  slug: string;
  name: string;
  cover: string | null;
  viewedAt: number;
};

// Key predates the Jamesplay name; kept so existing users keep their history.
const RECENT_KEY = "lootwire-game-recent";
const LEGACY_RECENT_KEY = "jamesxp-game-recent";
const MAX_RECENT = 12;

const readJson = <T>(key: string, fallback: T): T => {
  if (typeof window === "undefined") {
    return fallback;
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

const writeJson = (key: string, value: unknown): void => {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(key, JSON.stringify(value));
};

const asRecentList = (value: unknown): StoredGameRef[] =>
  Array.isArray(value)
    ? value.filter(
        (g): g is StoredGameRef =>
          typeof g === "object" && g !== null && typeof g.id === "number",
      )
    : [];

/**
 * Current records merged with any left under the pre-rebrand key.
 * Pure read: the legacy key is never written or removed, so an older tab
 * still writing to it can't lose a visit, and records written there keep
 * showing up here (deduped by id, newest first).
 */
const readMergedRecent = (): StoredGameRef[] => {
  const current = asRecentList(readJson<unknown>(RECENT_KEY, []));
  const legacy = asRecentList(readJson<unknown>(LEGACY_RECENT_KEY, []));
  if (legacy.length === 0) {
    return current;
  }
  const byId = new Map<number, StoredGameRef>();
  for (const g of [...current, ...legacy]) {
    const existing = byId.get(g.id);
    if (!existing || (g.viewedAt ?? 0) > (existing.viewedAt ?? 0)) {
      byId.set(g.id, g);
    }
  }
  return [...byId.values()]
    .sort((a, b) => (b.viewedAt ?? 0) - (a.viewedAt ?? 0))
    .slice(0, MAX_RECENT);
};

export const pushRecentlyViewed = (item: StoredGameRef): StoredGameRef[] => {
  const current = readMergedRecent();
  const next = [
    { ...item, viewedAt: Date.now() },
    ...current.filter((g) => g.id !== item.id),
  ].slice(0, MAX_RECENT);
  try {
    writeJson(RECENT_KEY, next);
  } catch {
    // Storage full or unavailable: keep the in-memory list.
  }
  return next;
};

export const readRecentlyViewed = (): StoredGameRef[] => readMergedRecent();
