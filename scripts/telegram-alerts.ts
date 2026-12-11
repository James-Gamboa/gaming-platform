/**
 * Telegram alerts: free games, PlayStation Plus news and PlayStation Store sales.
 *
 * Sources:
 *  - GamerPower giveaways API, filtered to PC (Epic, Steam, GOG) + PS4/PS5
 *  - PlayStation Blog, Push Square and PlayStation LifeStyle RSS feeds
 *    (PS Plus monthly/catalog, PS Plus "leaving" articles, PS Store sale posts)
 *
 * Usage: pnpm alerts:telegram [--dry-run]
 * Env:   TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID (not needed with --dry-run)
 */
import { XMLParser } from "fast-xml-parser";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

const GAMERPOWER_FILTER_URL =
  "https://www.gamerpower.com/api/filter?platform=epic-games-store.steam.gog.ps4.ps5&type=game";
const GAMERPOWER_ALL_URL = "https://www.gamerpower.com/api/giveaways?type=game";
const STATE_FILE = ".alerts-state/sent.json";
const RETENTION_MS = 60 * 24 * 60 * 60 * 1000;
const FETCH_TIMEOUT_MS = 20_000;
const OG_TIMEOUT_MS = 8_000;
const SEND_INTERVAL_MS = 1_100;
const CAPTION_LIMIT = 1024;
const MAX_NAMES = 10;
const FEED_UA = "Mozilla/5.0 (compatible; jamesplay-alerts)";

// ---------- Types ----------

export interface Giveaway {
  id: number;
  title: string;
  worth?: string;
  image?: string;
  type?: string;
  platforms?: string;
  end_date?: string;
  status?: string;
  open_giveaway_url?: string;
  gamerpower_url?: string;
}

export type PostKind = "psplus" | "leaving" | "sale";

export interface FeedPost {
  title: string;
  link: string;
  date: number;
  image?: string;
  names?: string[];
}

export interface ClassifiedPost {
  kind: PostKind;
  post: FeedPost;
}

export type SentState = Record<string, number>;

export interface Alert {
  key: string;
  text: string;
  photo?: string;
  /** Article to read an og:image from when no photo is known. */
  articleUrl?: string;
}

export interface FeedSource {
  name: string;
  url: string;
  kinds: readonly PostKind[];
}

export const FEEDS: readonly FeedSource[] = [
  { name: "PlayStation Blog", url: "https://blog.playstation.com/feed/", kinds: ["psplus", "leaving", "sale"] },
  { name: "Push Square", url: "https://www.pushsquare.com/feeds/latest", kinds: ["leaving", "sale"] },
  { name: "PlayStation LifeStyle", url: "https://www.playstationlifestyle.net/feed/", kinds: ["leaving", "sale"] },
];

// ---------- Pure logic ----------

/**
 * Platform labels as GamerPower returns them. PlayStation is documented as
 * "Playstation 4" / "Playstation 5"; the short "PS4"/"PS5" forms are accepted too.
 */
const WANTED_PLATFORMS =
  /^(epic games store|steam|gog|ps4|ps5|play\s?station\s?[45])$/i;

/** True when the giveaway is on PC (Epic, Steam, GOG) or PlayStation (PS4/PS5). */
export function isWantedPlatform(platforms?: string): boolean {
  return (platforms ?? "")
    .split(",")
    .map((p) => p.trim())
    .some((p) => WANTED_PLATFORMS.test(p));
}

export function isActiveFreeGame(g: Giveaway, now = Date.now()): boolean {
  if (g.type !== "Game") return false;
  if (g.status && g.status.toLowerCase() !== "active") return false;
  if (!isWantedPlatform(g.platforms)) return false;
  const end = parseEndDate(g.end_date);
  if (end !== null && end < now) return false;
  return true;
}

/** "Will Glow the Wisp (itchio) Giveaway" -> "Will Glow the Wisp". */
export function cleanGiveawayTitle(title: string): string {
  return (
    title
      .replace(/\s*giveaway\s*$/i, "")
      .replace(/\s*\((steam|epic games( store)?|gog|itch\.?io|ubisoft|prime gaming|android|ios|ps4|ps5|xbox[^)]*|switch)\)\s*$/i, "")
      .trim() || title.trim()
  );
}

export function parseEndDate(value?: string): number | null {
  if (!value || /^n\/a$/i.test(value.trim())) return null;
  const ms = Date.parse(value.replace(" ", "T") + "Z");
  return Number.isNaN(ms) ? null : ms;
}

export function isPsPlusPost(title: string): boolean {
  return /playstation plus|ps plus|game catalog/i.test(title);
}

const LEAVING_RE =
  /leav(e|ing)\s+(ps plus|playstation plus)|last chance.*(ps plus|playstation plus)|(ps plus|playstation plus).*leav(e|ing)/i;
const SALE_RE =
  /(playstation store|ps store|psn).*(sale|deals?|discount)|(sale|deals?|discount).*(playstation store|ps store|psn)|playstation.*\bdeals\b|days of play|black friday|holiday sale|big games big deals|extended play|double discounts|essential picks/i;

export function isLeavingPsPlusPost(title: string): boolean {
  return LEAVING_RE.test(title);
}

export function isPsStoreSalePost(title: string): boolean {
  return SALE_RE.test(title) && !isLeavingPsPlusPost(title) && !isPsPlusPost(title);
}

/** One kind per post: leaving wins over monthly PS Plus, which wins over sales. */
export function classifyPost(title: string, allowed: readonly PostKind[]): PostKind | null {
  if (isLeavingPsPlusPost(title)) return allowed.includes("leaving") ? "leaving" : null;
  if (isPsPlusPost(title)) return allowed.includes("psplus") ? "psplus" : null;
  if (isPsStoreSalePost(title)) return allowed.includes("sale") ? "sale" : null;
  return null;
}

export function pruneState(state: SentState, now = Date.now()): SentState {
  return Object.fromEntries(
    Object.entries(state).filter(
      // Bootstrap markers (`meta:*`) are permanent: pruning one would re-run
      // the first-run logic after a long feed outage.
      ([key, ts]) => key.startsWith("meta:") || now - ts < RETENTION_MS,
    ),
  );
}

/** Markers recorded once each feed-based alert type has been bootstrapped. */
export const PS_INIT_KEY = "meta:ps-initialized";
export const LEAVING_INIT_KEY = "meta:ps-leaving-initialized";
export const SALE_INIT_KEY = "meta:ps-sale-initialized";

export const INIT_KEYS: Record<PostKind, string> = {
  psplus: PS_INIT_KEY,
  leaving: LEAVING_INIT_KEY,
  sale: SALE_INIT_KEY,
};

const KEY_PREFIX: Record<PostKind, string> = { psplus: "ps:", leaving: "leave:", sale: "sale:" };

export function postKey(kind: PostKind, link: string): string {
  return KEY_PREFIX[kind] + link;
}

/**
 * Renews the timestamp of keys already recorded whose offers are still listed,
 * so long-running giveaways (or ones with no end date) are never pruned and
 * re-sent. Keys that were never recorded are left untouched.
 */
export function refreshStillListed(
  state: SentState,
  listedKeys: Iterable<string>,
  now = Date.now(),
): SentState {
  const next = { ...state };
  for (const key of listedKeys) {
    if (next[key] !== undefined) next[key] = now;
  }
  return next;
}

export function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

export function decodeEntities(s: string): string {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
}

/** First <img src> of an HTML fragment (absolute http(s) URLs only). */
export function firstImgSrc(html: string): string | undefined {
  const m = html.match(/<img\b[^>]*?\bsrc\s*=\s*["'](https?:\/\/[^"']+)["']/i);
  return m ? decodeEntities(m[1]) : undefined;
}

/** og:image from an article page (attribute order independent). */
export function extractOgImage(html: string): string | undefined {
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    if (!/property\s*=\s*["']og:image(:secure_url)?["']/i.test(tag)) continue;
    const m = tag.match(/content\s*=\s*["']([^"']+)["']/i);
    if (m && /^https?:\/\//i.test(m[1])) return decodeEntities(m[1]);
  }
  return undefined;
}

const stripTags = (h: string) => decodeEntities(h.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
const PLATFORM_SUFFIX = /\s*\((?:PS[45]|PlayStation [45])[^)]*\)\s*$/i;

/**
 * Game names from an article body: a list (<li>) of two or more entries, or
 * paragraph/line items shaped like "Game Name (PS5)". Empty when unsure.
 */
export function extractGameNames(html: string, max = MAX_NAMES): string[] {
  const clean = (raw: string) => stripTags(raw).replace(PLATFORM_SUFFIX, "").trim();
  const ok = (n: string) => n.length >= 2 && n.length <= 80 && !/https?:|@/.test(n);
  const dedupe = (xs: string[]) => [...new Set(xs)];

  const lis = [...html.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => clean(m[1])).filter(ok);
  if (lis.length >= 2) return dedupe(lis).slice(0, max);

  const lines = html
    .split(/<br\s*\/?>|<\/p>|\n/i)
    .map((l) => stripTags(l))
    .filter((l) => /^[^()]{2,80}\s*\((?:PS[45]|PlayStation [45])[^)]*\)$/i.test(l))
    .map((l) => l.replace(PLATFORM_SUFFIX, "").trim())
    .filter(ok);
  return lines.length >= 2 ? dedupe(lines).slice(0, max) : [];
}

export function formatGiveaway(g: Giveaway): Alert {
  const link = g.open_giveaway_url || g.gamerpower_url || "";
  const lines = [
    `🎁 Gratis para quedártelo: <b>${escapeHtml(cleanGiveawayTitle(g.title))}</b>`,
    `Plataforma: ${escapeHtml(g.platforms ?? "No especificada")}`,
  ];
  if (g.worth && !/^n\/a$/i.test(g.worth)) lines.push(`Valor: ${escapeHtml(g.worth)}`);
  if (g.end_date && !/^n\/a$/i.test(g.end_date)) lines.push(`Hasta: ${escapeHtml(g.end_date)}`);
  lines.push(escapeHtml(link));
  return { key: `gp:${g.id}`, text: lines.join("\n"), photo: g.image || undefined };
}

export function formatPsPost(p: FeedPost): Alert {
  const text = [
    `🎮 PlayStation Plus: <b>${escapeHtml(p.title)}</b>`,
    "Incluido con la suscripción PS Plus",
    escapeHtml(p.link),
  ].join("\n");
  return { key: postKey("psplus", p.link), text, photo: p.image, articleUrl: p.link };
}

export function formatSalePost(p: FeedPost): Alert {
  const text = [`🏷️ Ofertas PlayStation Store: <b>${escapeHtml(p.title)}</b>`, escapeHtml(p.link)].join("\n");
  return { key: postKey("sale", p.link), text, photo: p.image, articleUrl: p.link };
}

/** Leaving alert; the name list is trimmed so the caption stays within Telegram's limit. */
export function formatLeavingPost(p: FeedPost): Alert {
  const names = (p.names ?? []).slice(0, MAX_NAMES);
  const build = (n: string[]) =>
    [
      `⏳ Se van de PS Plus: <b>${escapeHtml(p.title)}</b>`,
      ...n.map((x) => `• ${escapeHtml(x)}`),
      escapeHtml(p.link),
    ].join("\n");
  let text = build(names);
  while (text.length > CAPTION_LIMIT && names.length > 0) {
    names.pop();
    text = build(names);
  }
  return { key: postKey("leaving", p.link), text, photo: p.image, articleUrl: p.link };
}

const POST_FORMATTERS: Record<PostKind, (p: FeedPost) => Alert> = {
  psplus: formatPsPost,
  leaving: formatLeavingPost,
  sale: formatSalePost,
};

/** Decide which alerts to send and which keys to mark as seen. */
export function planAlerts(
  giveaways: Giveaway[],
  posts: ClassifiedPost[],
  state: SentState | null,
  now = Date.now(),
): { toSend: Alert[]; toMark: string[] } {
  const seen = state ?? {};
  const toSend: Alert[] = [];
  const toMark: string[] = [];
  for (const a of giveaways.filter((g) => isActiveFreeGame(g, now)).map(formatGiveaway)) {
    if (seen[a.key] === undefined) toSend.push(a);
  }
  // Each feed-based kind bootstraps independently of the state file: its first
  // successful fetch sends only the latest post instead of the whole backlog.
  for (const kind of ["psplus", "leaving", "sale"] as const) {
    // State saved before the PS Plus marker existed already holds `ps:` keys:
    // treat it as bootstrapped so no unsent newer post is marked as seen.
    const legacyPsPlus =
      kind === "psplus" &&
      Object.keys(seen).some((key) => key.startsWith(KEY_PREFIX.psplus));
    const first = seen[INIT_KEYS[kind]] === undefined && !legacyPsPlus;
    const byLink = new Map<string, FeedPost>();
    for (const c of posts) if (c.kind === kind && !byLink.has(c.post.link)) byLink.set(c.post.link, c.post);
    [...byLink.values()]
      .sort((a, b) => b.date - a.date)
      .map(POST_FORMATTERS[kind])
      .forEach((a, i) => {
        if (seen[a.key] !== undefined) return;
        if (first && i > 0) toMark.push(a.key); // first run: only the latest post
        else toSend.push(a);
      });
  }
  return { toSend, toMark };
}

// ---------- IO ----------

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function fetchGiveawayList(url: string): Promise<Giveaway[]> {
  const res = await fetch(url, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
  if (!res.ok) throw new Error(`GamerPower HTTP ${res.status}`);
  const data: unknown = await res.json();
  if (!Array.isArray(data)) throw new Error("GamerPower: unexpected response shape");
  return data as Giveaway[];
}

/** Platform-filtered endpoint first; falls back to the full list (filtered locally). */
async function fetchGiveaways(): Promise<Giveaway[]> {
  try {
    return await fetchGiveawayList(GAMERPOWER_FILTER_URL);
  } catch (e) {
    console.error(`GamerPower filter endpoint failed (${e instanceof Error ? e.message : String(e)}); using full list`);
    return fetchGiveawayList(GAMERPOWER_ALL_URL);
  }
}

type XmlNode = Record<string, unknown>;
const asArray = (v: unknown): unknown[] => (Array.isArray(v) ? v : v === undefined ? [] : [v]);
const text = (v: unknown): string =>
  typeof v === "string" ? v : typeof v === "number" ? String(v) : v && typeof v === "object" ? text((v as XmlNode)["#text"]) : "";

/** Cover from media:content / media:thumbnail / enclosure, else the first <img> of the body. */
function itemImage(i: XmlNode, body: string): string | undefined {
  for (const field of ["media:content", "media:thumbnail", "enclosure"]) {
    for (const node of asArray(i[field])) {
      const url = node && typeof node === "object" ? (node as XmlNode)["@_url"] : undefined;
      if (typeof url === "string" && /^https?:\/\//i.test(url)) return url;
    }
  }
  return firstImgSrc(body);
}

export function parseFeed(xml: string): FeedPost[] {
  const parsed = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" }).parse(xml);
  const items = asArray(parsed?.rss?.channel?.item) as XmlNode[];
  return items
    .map((i) => {
      const body = text(i["content:encoded"]) || text(i.description);
      return {
        title: decodeEntities(text(i.title)).trim(),
        link: text(i.link).trim(),
        date: Date.parse(text(i.pubDate)) || 0,
        image: itemImage(i, body),
        names: extractGameNames(body),
      };
    })
    .filter((p) => p.title && p.link);
}

async function fetchFeed(src: FeedSource): Promise<ClassifiedPost[]> {
  const res = await fetch(src.url, {
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    headers: { "User-Agent": FEED_UA },
  });
  if (!res.ok) throw new Error(`${src.name} HTTP ${res.status}`);
  const out: ClassifiedPost[] = [];
  for (const post of parseFeed(await res.text())) {
    const kind = classifyPost(post.title, src.kinds);
    if (kind) out.push({ kind, post });
  }
  return out;
}

/** Best effort: reads og:image for alerts with no cover. Never throws. */
async function resolveCovers(alerts: Alert[]): Promise<void> {
  for (const a of alerts) {
    if (a.photo || !a.articleUrl) continue;
    try {
      const res = await fetch(a.articleUrl, {
        signal: AbortSignal.timeout(OG_TIMEOUT_MS),
        headers: { "User-Agent": FEED_UA },
      });
      if (res.ok) a.photo = extractOgImage(await res.text());
    } catch {
      // No cover: the alert is sent as plain text.
    }
  }
}

function loadState(): SentState | null {
  if (!existsSync(STATE_FILE)) return null;
  try {
    const parsed: unknown = JSON.parse(readFileSync(STATE_FILE, "utf8"));
    return parsed && typeof parsed === "object" ? (parsed as SentState) : null;
  } catch {
    return null;
  }
}

/** Atomic write: a crash mid-write can never leave a truncated state file. */
function saveState(state: SentState): void {
  mkdirSync(dirname(STATE_FILE), { recursive: true });
  const tmp = `${STATE_FILE}.tmp`;
  writeFileSync(tmp, JSON.stringify(state, null, 2));
  renameSync(tmp, STATE_FILE);
}

async function telegram(
  token: string,
  method: string,
  body: Record<string, unknown>,
  retried = false,
): Promise<boolean> {
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (res.status === 429 && !retried) {
    const j = (await res.json().catch(() => ({}))) as { parameters?: { retry_after?: number } };
    await sleep(((j.parameters?.retry_after ?? 5) + 1) * 1000);
    return telegram(token, method, body, true);
  }
  if (!res.ok) console.error(`Telegram ${method} failed: HTTP ${res.status}`);
  return res.ok;
}

/** Sends one alert. Never throws: network errors and timeouts count as a failed delivery. */
async function deliver(token: string, chatId: string, a: Alert): Promise<boolean> {
  try {
    if (a.photo && a.text.length <= 1024) {
      const ok = await telegram(token, "sendPhoto", {
        chat_id: chatId,
        photo: a.photo,
        caption: a.text,
        parse_mode: "HTML",
      });
      if (ok) return true;
    }
    return await telegram(token, "sendMessage", {
      chat_id: chatId,
      text: a.text,
      parse_mode: "HTML",
      link_preview_options: { is_disabled: false },
    });
  } catch (e) {
    console.error(`Delivery of ${a.key} failed: ${e instanceof Error ? e.message : String(e)}`);
    return false;
  }
}

async function main(): Promise<void> {
  const dryRun = process.argv.includes("--dry-run");
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!dryRun && (!token || !chatId)) {
    console.error("Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID (use --dry-run to preview).");
    process.exit(1);
  }

  const [gp, ...feeds] = await Promise.allSettled([fetchGiveaways(), ...FEEDS.map(fetchFeed)]);
  const giveaways = gp.status === "fulfilled" ? (gp.value as Giveaway[]) : [];
  if (gp.status === "rejected") console.error(`GamerPower source failed: ${gp.reason}`);
  const posts: ClassifiedPost[] = [];
  const okKinds = new Set<PostKind>();
  const summary = [`GamerPower=${gp.status === "fulfilled" ? giveaways.length + " items" : "FAILED"}`];
  feeds.forEach((f, idx) => {
    const src = FEEDS[idx];
    if (f.status === "fulfilled") {
      posts.push(...(f.value as ClassifiedPost[]));
      src.kinds.forEach((k) => okKinds.add(k));
      summary.push(`${src.name}=${(f.value as ClassifiedPost[]).length} matching posts`);
    } else {
      console.error(`${src.name} source failed: ${f.reason}`);
      summary.push(`${src.name}=FAILED`);
    }
  });
  console.log(`Sources: ${summary.join(", ")}`);

  const loaded = loadState();
  const now = Date.now();
  const listedKeys = [
    ...giveaways.filter((g) => isActiveFreeGame(g, now)).map((g) => `gp:${g.id}`),
    ...posts.map((c) => postKey(c.kind, c.post.link)),
  ];
  let state = pruneState(refreshStillListed(loaded ?? {}, listedKeys, now), now);
  const { toSend, toMark } = planAlerts(giveaways, posts, loaded === null ? null : state, now);
  console.log(`First run: ${loaded === null}. Alerts to send: ${toSend.length}`);
  // Keep each bootstrap marker alive only while a feed serving that kind is reachable.
  for (const k of okKinds) state = { ...state, [INIT_KEYS[k]]: now };

  await resolveCovers(toSend);

  if (dryRun) {
    const games = toSend.filter((a) => a.key.startsWith("gp:"));
    const count = (re: RegExp) => games.filter((a) => re.test(a.text)).length;
    console.log(
      `Dry run: ${games.length} free games (Epic ${count(/Epic/i)}, Steam ${count(/Steam/i)}, GOG ${count(/GOG/i)}, PlayStation ${count(/PS[45]/i)}), ` +
        (["psplus", "leaving", "sale"] as const)
          .map((k) => `${toSend.filter((a) => a.key.startsWith(KEY_PREFIX[k])).length} ${k}`)
          .join(", "),
    );
    for (const a of toSend) console.log(`\n--- ${a.key}${a.photo ? " [photo: " + a.photo + "]" : " [no photo]"}\n${a.text}`);
    return;
  }

  // Items intentionally skipped (e.g. older posts on the first run).
  for (const k of toMark) state[k] = now;
  saveState(state);

  // Only confirmed deliveries are recorded, and state is persisted after each
  // one, so a later failure or crash never loses or fakes a delivery. Failed
  // alerts stay unrecorded and are retried on the next run.
  let sentCount = 0;
  for (const a of toSend) {
    if (await deliver(token as string, chatId as string, a)) {
      state[a.key] = Date.now();
      saveState(state);
      sentCount++;
    }
    await sleep(SEND_INTERVAL_MS);
  }
  console.log(`Sent ${sentCount}/${toSend.length} alerts.`);
  if (sentCount < toSend.length) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e) => {
    console.error(`Fatal: ${e instanceof Error ? e.message : String(e)}`);
    process.exit(1);
  });
}
