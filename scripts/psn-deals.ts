/**
 * Pure helpers for PlayStation Store deals read from psprices.com RSS titles.
 * No IO and no side effects: safe to import anywhere.
 */

export interface ParsedPsTitle {
  platforms: string[];
  name: string;
  discountPct?: number;
  oldPrice?: number;
  newPrice: number;
  plusPrice?: number;
}

export interface PsnDeal extends ParsedPsTitle {
  gameId: string;
  /** Link without the tracking query string. */
  link: string;
  image?: string;
}

export type PsnDealKind = "free" | "plus-free" | "deal";

export const PSN_CHEAP_MAX_PRICE = 2.99;
export const PSN_MIN_BASE_PRICE = 19.99;

const money = (s: string) => Number(s.replace(/,/g, ""));
const NUM = String.raw`(\d[\d,]*(?:\.\d+)?)`;
// "Name −100% ($14.99 → $0)" or "... ($49.99 → $49.99 / $0 PS+)"
const DISCOUNT_RE = new RegExp(
  String.raw`^(.+?)\s+[−-](\d+)%\s+\(\$${NUM}\s*(?:→|->)\s*\$${NUM}(?:\s*/\s*\$${NUM}\s*PS\+)?\)$`,
);
// "Name $19.99 / $15.99 PS+" or "Name $19.99"
const PLAIN_RE = new RegExp(String.raw`^(.+?)\s+\$${NUM}(?:\s*/\s*\$${NUM}\s*PS\+)?$`);

/** Parses "[PS5] Name −50% ($10 → $5)" style titles. Null when unsure. */
export function parsePsPricesTitle(title: string): ParsedPsTitle | null {
  const head = title.trim().match(/^\[([^\]]+)\]\s+(.+)$/);
  if (!head) return null;
  const platforms = head[1].split(/\s+/).filter(Boolean);
  const rest = head[2].trim();

  const d = rest.match(DISCOUNT_RE);
  if (d) {
    const result: ParsedPsTitle = {
      platforms,
      name: d[1].trim(),
      discountPct: Number(d[2]),
      oldPrice: money(d[3]),
      newPrice: money(d[4]),
    };
    if (d[5] !== undefined) result.plusPrice = money(d[5]);
    return validate(result);
  }
  const p = rest.match(PLAIN_RE);
  if (p) {
    const result: ParsedPsTitle = { platforms, name: p[1].trim(), newPrice: money(p[2]) };
    if (p[3] !== undefined) result.plusPrice = money(p[3]);
    return validate(result);
  }
  return null;
}

function validate(r: ParsedPsTitle): ParsedPsTitle | null {
  const nums = [r.newPrice, r.oldPrice, r.plusPrice, r.discountPct].filter((n) => n !== undefined);
  if (!r.name || r.platforms.length === 0 || nums.some((n) => !Number.isFinite(n))) return null;
  return r;
}

/** True when the bracket tag names a PlayStation platform. */
export const isPlayStation = (platforms: readonly string[]): boolean =>
  platforms.some((p) => /^PS[45]$/i.test(p));

/** Numeric game id from a psprices game URL, or null. */
export function psPricesGameId(link: string): string | null {
  return link.match(/\/game\/(\d+)(?:\/|\?|$)/)?.[1] ?? null;
}

/** Link without query string or fragment. */
export function stripQuery(link: string): string {
  return link.split(/[?#]/)[0];
}

export function classifyPsnDeal(d: PsnDeal): PsnDealKind | null {
  if (d.newPrice === 0) return "free";
  if (d.plusPrice === 0 && d.newPrice > 0) return "plus-free";
  if (
    d.newPrice > 0 &&
    d.newPrice <= PSN_CHEAP_MAX_PRICE &&
    d.oldPrice !== undefined &&
    d.oldPrice >= PSN_MIN_BASE_PRICE
  ) {
    return "deal";
  }
  return null;
}

export function psnDealKey(kind: PsnDealKind, d: PsnDeal): string {
  if (kind === "free") return `psn-free:${d.gameId}`;
  if (kind === "plus-free") return `psn-plus-free:${d.gameId}`;
  return `psn-deal:${d.gameId}:${d.newPrice}`;
}

/** Dedupes by game id, merging platforms and keeping the best known prices/cover. */
export function dedupePsnDeals(deals: readonly PsnDeal[]): PsnDeal[] {
  const byId = new Map<string, PsnDeal>();
  for (const d of deals) {
    const prev = byId.get(d.gameId);
    if (!prev) {
      byId.set(d.gameId, { ...d, platforms: [...d.platforms] });
      continue;
    }
    for (const p of d.platforms) if (!prev.platforms.includes(p)) prev.platforms.push(p);
    prev.image ??= d.image;
    if (d.plusPrice !== undefined && (prev.plusPrice === undefined || d.plusPrice < prev.plusPrice)) {
      prev.plusPrice = d.plusPrice;
    }
    if (d.newPrice < prev.newPrice) {
      prev.newPrice = d.newPrice;
      prev.oldPrice = d.oldPrice ?? prev.oldPrice;
      prev.discountPct = d.discountPct ?? prev.discountPct;
    }
  }
  return [...byId.values()];
}

// ---------- "Well-known" check (Steam store search + metascore) ----------

export const MIN_METASCORE = 70;

export interface SteamSearchItem {
  id?: number;
  name?: string;
  metascore?: string | number;
}

const EDITION_RE =
  /\b(?:legacy|deluxe|cross-gen|standard|ultimate|digital|gold|premium)\s+edition\b|\bps[45]\s*(?:&|\/|and)\s*ps[45]\b/gi;

/** Display name without trademark marks, edition words, platform suffixes. */
export function normalizePsnName(name: string): string {
  return name
    .replace(/[™®©]/g, "")
    .replace(EDITION_RE, " ")
    .replace(/\(\s*ps[45]\s*\)\s*$/i, "")
    .replace(/[\s:\-–—]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const looseKey = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

/** Best Steam result for a name: exact (loose) equality first, then startsWith. */
export function matchSteamItem(
  name: string,
  items: readonly SteamSearchItem[],
): SteamSearchItem | null {
  const key = looseKey(normalizePsnName(name));
  if (!key) return null;
  const named = items.filter((i) => typeof i.name === "string");
  const keyOf = (i: SteamSearchItem) => looseKey(normalizePsnName(i.name as string));
  return (
    named.find((i) => keyOf(i) === key) ?? named.find((i) => keyOf(i).startsWith(key)) ?? null
  );
}

export function parseMetascore(v: unknown): number | null {
  const n = typeof v === "number" ? v : typeof v === "string" && v.trim() ? Number(v) : NaN;
  return Number.isFinite(n) ? n : null;
}

export const MIN_RECOMMENDATIONS = 5000;

export interface WellKnownSignals {
  metascore?: number | null;
  recommendations?: number;
}

/** Why the game counts as well-known (for logs), or null when it does not. */
export function wellKnownScore(s: WellKnownSignals): string | null {
  if (s.metascore != null && s.metascore >= MIN_METASCORE) return `metascore ${s.metascore}`;
  if (s.recommendations !== undefined && s.recommendations >= MIN_RECOMMENDATIONS) {
    return `recommendations ${s.recommendations}`;
  }
  return null;
}

/** Steam appdetails response -> signals. Empty when success is false or data is missing. */
export function parseAppDetails(json: unknown, appId: number): WellKnownSignals {
  const entry = (json as Record<string, { success?: boolean; data?: unknown }> | null)?.[String(appId)];
  if (!entry || entry.success !== true || !entry.data || typeof entry.data !== "object") return {};
  const data = entry.data as { metacritic?: { score?: unknown }; recommendations?: { total?: unknown } };
  const out: WellKnownSignals = {};
  const score = parseMetascore(data.metacritic?.score);
  if (score !== null) out.metascore = score;
  const total = Number(data.recommendations?.total);
  if (Number.isFinite(total)) out.recommendations = total;
  return out;
}

/** Unseen cheap-deal candidates with their state keys, highest base price first. */
export function psnDealCandidates(
  deals: readonly PsnDeal[],
  seen: Record<string, number>,
): { deal: PsnDeal; key: string }[] {
  return deals
    .filter((d) => classifyPsnDeal(d) === "deal")
    .map((deal) => ({ deal, key: psnDealKey("deal", deal) }))
    .filter(({ key }) => seen[key] === undefined)
    .sort((a, b) => (b.deal.oldPrice as number) - (a.deal.oldPrice as number));
}
