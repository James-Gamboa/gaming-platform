export type StoredGameRef = {
  id: number;
  slug: string;
  name: string;
  cover: string | null;
  viewedAt: number;
};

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

/** One-time merge of records stored under the pre-rebrand key into the current key. */
const migrateLegacyRecent = (): void => {
  if (typeof window === "undefined") {
    return;
  }
  try {
    const legacyRaw = window.localStorage.getItem(LEGACY_RECENT_KEY);
    if (!legacyRaw) {
      return;
    }
    const legacyParsed: unknown = JSON.parse(legacyRaw);
    const legacy = Array.isArray(legacyParsed)
      ? (legacyParsed as StoredGameRef[])
      : [];
    const current = readJson<StoredGameRef[]>(RECENT_KEY, []);
    const seen = new Set(current.map((g) => g.id));
    const merged = [
      ...current,
      ...legacy.filter((g) => {
        if (!g || seen.has(g.id)) {
          return false;
        }
        seen.add(g.id);
        return true;
      }),
    ]
      .sort((a, b) => (b.viewedAt ?? 0) - (a.viewedAt ?? 0))
      .slice(0, MAX_RECENT);
    writeJson(RECENT_KEY, merged);
    window.localStorage.removeItem(LEGACY_RECENT_KEY);
  } catch {
    // Storage unavailable or corrupt legacy data: ignore and keep going.
  }
};

export const pushRecentlyViewed = (item: StoredGameRef): StoredGameRef[] => {
  migrateLegacyRecent();
  const current = readJson<StoredGameRef[]>(RECENT_KEY, []);
  const next = [
    { ...item, viewedAt: Date.now() },
    ...current.filter((g) => g.id !== item.id),
  ].slice(0, MAX_RECENT);
  writeJson(RECENT_KEY, next);
  return next;
};

export const readRecentlyViewed = (): StoredGameRef[] => {
  migrateLegacyRecent();
  return readJson<StoredGameRef[]>(RECENT_KEY, []);
};
