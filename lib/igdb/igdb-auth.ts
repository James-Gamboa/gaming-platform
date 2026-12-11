import "server-only";

import {
  getTwitchClientId,
  getTwitchClientSecret,
} from "@/lib/igdb/igdb-credentials";

type TwitchTokenResponse = {
  access_token: string;
  expires_in: number;
  token_type: string;
};

type CachedToken = {
  accessToken: string;
  expiresAtMs: number;
};

/** Module-level token cache (process lifetime). Refresh ~60s before expiry. */
let cachedToken: CachedToken | null = null;

const TOKEN_SKEW_MS = 60_000;

/** Upper bound for one OAuth refresh, shared by every waiting caller. */
const REFRESH_DEADLINE_MS = 15_000;

/** Shared in-flight refresh so concurrent callers never race on the cache. */
let inflightRefresh: Promise<string | null> | null = null;

type GetIgdbAccessTokenOptions = {
  /**
   * Stop waiting for a token refresh after this many ms and return null.
   * The refresh itself keeps running, so its result still lands in the cache
   * for later callers. Omit to wait for the refresh to settle.
   */
  timeoutMs?: number;
};

const refreshToken = async (
  clientId: string,
  clientSecret: string,
): Promise<string | null> => {
  const url = new URL("https://id.twitch.tv/oauth2/token");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("client_secret", clientSecret);
  url.searchParams.set("grant_type", "client_credentials");

  try {
    const res = await fetch(url.toString(), {
      method: "POST",
      cache: "no-store",
      // Hard ceiling for the shared refresh: a stuck request must fail and
      // clear `inflightRefresh` so the next caller can start a fresh one.
      signal: AbortSignal.timeout(REFRESH_DEADLINE_MS),
    });
    if (!res.ok) {
      return null;
    }
    const data = (await res.json()) as TwitchTokenResponse;
    if (!data.access_token || !data.expires_in) {
      return null;
    }
    cachedToken = {
      accessToken: data.access_token,
      expiresAtMs: Date.now() + data.expires_in * 1000,
    };
    return cachedToken.accessToken;
  } catch {
    return null;
  }
};

const withTimeout = (
  promise: Promise<string | null>,
  timeoutMs: number,
): Promise<string | null> =>
  new Promise((resolve) => {
    const timer = setTimeout(() => resolve(null), timeoutMs);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      () => {
        clearTimeout(timer);
        resolve(null);
      },
    );
  });

/**
 * App access token for IGDB (Twitch client-credentials).
 * @see https://api-docs.igdb.com/#authentication
 */
export const getIgdbAccessToken = async (
  options: GetIgdbAccessTokenOptions = {},
): Promise<string | null> => {
  const clientId = getTwitchClientId();
  const clientSecret = getTwitchClientSecret();
  if (!clientId || !clientSecret) {
    return null;
  }

  if (cachedToken && cachedToken.expiresAtMs > Date.now() + TOKEN_SKEW_MS) {
    return cachedToken.accessToken;
  }

  if (!inflightRefresh) {
    inflightRefresh = refreshToken(clientId, clientSecret).finally(() => {
      inflightRefresh = null;
    });
  }

  return options.timeoutMs === undefined
    ? inflightRefresh
    : withTimeout(inflightRefresh, options.timeoutMs);
};
