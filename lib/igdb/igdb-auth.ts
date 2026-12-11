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

/**
 * App access token for IGDB (Twitch client-credentials).
 * @see https://api-docs.igdb.com/#authentication
 */
export const getIgdbAccessToken = async (): Promise<string | null> => {
  const clientId = getTwitchClientId();
  const clientSecret = getTwitchClientSecret();
  if (!clientId || !clientSecret) {
    return null;
  }

  const now = Date.now();
  if (cachedToken && cachedToken.expiresAtMs > now + TOKEN_SKEW_MS) {
    return cachedToken.accessToken;
  }

  const url = new URL("https://id.twitch.tv/oauth2/token");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("client_secret", clientSecret);
  url.searchParams.set("grant_type", "client_credentials");

  try {
    const res = await fetch(url.toString(), {
      method: "POST",
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) {
      cachedToken = null;
      return null;
    }
    const data = (await res.json()) as TwitchTokenResponse;
    if (!data.access_token || !data.expires_in) {
      cachedToken = null;
      return null;
    }
    cachedToken = {
      accessToken: data.access_token,
      expiresAtMs: now + data.expires_in * 1000,
    };
    return cachedToken.accessToken;
  } catch {
    cachedToken = null;
    return null;
  }
};
