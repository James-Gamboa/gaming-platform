export type StoredGameRef = {
  id: number;
  slug: string;
  name: string;
  cover: string | null;
  viewedAt: number;
};

const RECENT_KEY = "lootwire-game-recent";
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

export const pushRecentlyViewed = (item: StoredGameRef): StoredGameRef[] => {
  const current = readJson<StoredGameRef[]>(RECENT_KEY, []);
  const next = [
    { ...item, viewedAt: Date.now() },
    ...current.filter((g) => g.id !== item.id),
  ].slice(0, MAX_RECENT);
  writeJson(RECENT_KEY, next);
  return next;
};

export const readRecentlyViewed = (): StoredGameRef[] =>
  readJson<StoredGameRef[]>(RECENT_KEY, []);
