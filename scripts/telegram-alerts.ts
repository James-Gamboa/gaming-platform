/**
 * Telegram alerts for FREE games only.
 *
 * Sources:
 *  - GamerPower giveaways API (free-to-keep full games)
 *  - PlayStation Blog RSS (PS Plus monthly / Game Catalog announcements)
 *
 * Usage: pnpm alerts:telegram [--dry-run]
 * Env:   TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID (not needed with --dry-run)
 */
import { XMLParser } from "fast-xml-parser";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const GAMERPOWER_URL = "https://www.gamerpower.com/api/giveaways?type=game";
const PS_FEED_URL = "https://blog.playstation.com/feed/";
const STATE_FILE = ".alerts-state/sent.json";
const RETENTION_MS = 60 * 24 * 60 * 60 * 1000;
const FETCH_TIMEOUT_MS = 20_000;
const SEND_INTERVAL_MS = 1_100;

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

export interface PsPost {
  title: string;
  link: string;
  date: number;
}

export type SentState = Record<string, number>;

export interface Alert {
  key: string;
  text: string;
  photo?: string;
}

// ---------- Pure logic ----------

export function isActiveFreeGame(g: Giveaway, now = Date.now()): boolean {
  if (g.type !== "Game") return false;
  if (g.status && g.status.toLowerCase() !== "active") return false;
  if (isMobileOnly(g.platforms)) return false;
  const end = parseEndDate(g.end_date);
  if (end !== null && end < now) return false;
  return true;
}

const MOBILE_PLATFORMS = /^(android|ios)$/i;

/** True when every listed platform is a phone store (no PC or console). */
export function isMobileOnly(platforms?: string): boolean {
  const list = (platforms ?? "")
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  return list.length > 0 && list.every((p) => MOBILE_PLATFORMS.test(p));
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

export function pruneState(state: SentState, now = Date.now()): SentState {
  return Object.fromEntries(
    Object.entries(state).filter(
      // Bootstrap markers (`meta:*`) are permanent: pruning one would re-run
      // the first-run logic after a long feed outage.
      ([key, ts]) => key.startsWith("meta:") || now - ts < RETENTION_MS,
    ),
  );
}

/** Marker recorded once the PS Plus feed has been bootstrapped successfully. */
export const PS_INIT_KEY = "meta:ps-initialized";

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

export function formatPsPost(p: PsPost): Alert {
  const text = [
    `🎮 PlayStation Plus: <b>${escapeHtml(p.title)}</b>`,
    "Incluido con la suscripción PS Plus",
    escapeHtml(p.link),
  ].join("\n");
  return { key: `ps:${p.link}`, text };
}

/** Decide which alerts to send and which keys to mark as seen. */
export function planAlerts(
  giveaways: Giveaway[],
  psPosts: PsPost[],
  state: SentState | null,
  now = Date.now(),
): { toSend: Alert[]; toMark: string[] } {
  const seen = state ?? {};
  // PlayStation bootstraps independently of the state file: if the feed
  // failed on the very first run, its first successful fetch still sends only
  // the latest post instead of the whole backlog.
  // State files written before the marker existed already hold `ps:` keys:
  // treat them as bootstrapped so no unsent post is silently marked as seen.
  const first =
    seen[PS_INIT_KEY] === undefined &&
    !Object.keys(seen).some((key) => key.startsWith("ps:"));
  const games = giveaways.filter((g) => isActiveFreeGame(g, now)).map(formatGiveaway);
  const posts = [...psPosts].sort((a, b) => b.date - a.date).map(formatPsPost);

  const toSend: Alert[] = [];
  const toMark: string[] = [];
  for (const a of games) {
    if (seen[a.key] === undefined) toSend.push(a);
  }
  posts.forEach((a, i) => {
    if (seen[a.key] !== undefined) return;
    if (first && i > 0) toMark.push(a.key); // first run: only the latest post
    else toSend.push(a);
  });
  return { toSend, toMark };
}

// ---------- IO ----------

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function fetchGiveaways(): Promise<Giveaway[]> {
  const res = await fetch(GAMERPOWER_URL, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
  if (!res.ok) throw new Error(`GamerPower HTTP ${res.status}`);
  const data: unknown = await res.json();
  if (!Array.isArray(data)) throw new Error("GamerPower: unexpected response shape");
  return data as Giveaway[];
}

async function fetchPsPosts(): Promise<PsPost[]> {
  const res = await fetch(PS_FEED_URL, {
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    headers: { "User-Agent": "Mozilla/5.0 (compatible; jamesplay-alerts)" },
  });
  if (!res.ok) throw new Error(`PlayStation Blog HTTP ${res.status}`);
  const xml = await res.text();
  const parsed = new XMLParser({ ignoreAttributes: true }).parse(xml);
  const raw = parsed?.rss?.channel?.item;
  const items: Array<Record<string, unknown>> = Array.isArray(raw) ? raw : raw ? [raw] : [];
  return items
    .map((i) => ({
      title: String(i.title ?? "").trim(),
      link: String(i.link ?? "").trim(),
      date: Date.parse(String(i.pubDate ?? "")) || 0,
    }))
    .filter((p) => p.title && p.link && isPsPlusPost(p.title));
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

  const [gp, ps] = await Promise.allSettled([fetchGiveaways(), fetchPsPosts()]);
  if (gp.status === "rejected") console.error(`GamerPower source failed: ${gp.reason}`);
  if (ps.status === "rejected") console.error(`PlayStation Blog source failed: ${ps.reason}`);
  const giveaways = gp.status === "fulfilled" ? gp.value : [];
  const psPosts = ps.status === "fulfilled" ? ps.value : [];
  console.log(
    `Sources: GamerPower=${gp.status === "fulfilled" ? giveaways.length + " items" : "FAILED"}, ` +
      `PS Blog=${ps.status === "fulfilled" ? psPosts.length + " PS Plus posts" : "FAILED"}`,
  );

  const loaded = loadState();
  const now = Date.now();
  const listedKeys = [
    ...giveaways.filter((g) => isActiveFreeGame(g, now)).map((g) => `gp:${g.id}`),
    ...psPosts.map((p) => `ps:${p.link}`),
  ];
  let state = pruneState(refreshStillListed(loaded ?? {}, listedKeys, now), now);
  const { toSend, toMark } = planAlerts(giveaways, psPosts, loaded === null ? null : state, now);
  console.log(`First run: ${loaded === null}. Alerts to send: ${toSend.length}`);
  if (ps.status === "fulfilled") {
    // Keep the PS bootstrap marker alive only while the feed is reachable.
    state = { ...state, [PS_INIT_KEY]: now };
  }

  if (dryRun) {
    const ps4 = toSend.filter((a) => a.key.startsWith("gp:") && /PS[45]|PlayStation/i.test(a.text));
    console.log(`Dry run: ${toSend.filter((a) => a.key.startsWith("gp:")).length} free games (${ps4.length} PlayStation), ${toSend.filter((a) => a.key.startsWith("ps:")).length} PS Plus posts`);
    for (const a of toSend) console.log(`\n--- ${a.key}${a.photo ? " [photo]" : ""}\n${a.text}`);
    return;
  }

  // Items intentionally skipped (e.g. older PS Plus posts on the first run).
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

main().catch((e) => {
  console.error(`Fatal: ${e instanceof Error ? e.message : String(e)}`);
  process.exit(1);
});
