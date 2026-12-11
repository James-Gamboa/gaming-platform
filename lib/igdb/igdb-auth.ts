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
    const data: unknown = await res.json();
    if (!isTwitchTokenResponse(data)) {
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

const isTwitchTokenResponse = (value: unknown): value is TwitchTokenResponse => {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const { access_token: accessToken, expires_in: expiresIn } =
    value as Record<string, unknown>;
  return (
    typeof accessToken === "string" &&
    accessToken.length > 0 &&
    typeof expiresIn === "number" &&
    Number.isFinite(expiresIn) &&
    expiresIn > 0
  );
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

  const startRefresh = (): Promise<string | null> => {
    if (!inflightRefresh) {
      inflightRefresh = refreshToken(clientId, clientSecret).finally(() => {
        inflightRefresh = null;
      });
    }
    return inflightRefresh;
  };

  const joinedExisting = inflightRefresh !== null;
  const refresh = startRefresh();

  if (options.timeoutMs !== undefined) {
    return withTimeout(refresh, options.timeoutMs);
  }

  const token = await refresh;
  // A caller that joined a refresh already in flight may have arrived just
  // before its deadline. Give it one refresh of its own instead of failing.
  if (token === null && joinedExisting) {
    return startRefresh();
  }
  return token;
};
