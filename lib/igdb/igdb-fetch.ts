import "server-only";

import { getIgdbAccessToken } from "@/lib/igdb/igdb-auth";
import { getTwitchClientId } from "@/lib/igdb/igdb-credentials";

const IGDB_BASE = "https://api.igdb.com/v4";
const IGDB_REVALIDATE_SECONDS = 900;
const IGDB_FETCH_MAX_ATTEMPTS = 3;

const sleep = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

const isTransientStatus = (status: number): boolean =>
  status === 408 || status === 429 || status >= 500;

export type IgdbRequestOptions = {
  /** Abort each fetch attempt after this many ms. Default: no client-side timeout. */
  timeoutMs?: number;
  /** Override the retry budget for transient failures. */
  maxAttempts?: number;
};

/**
 * POST Apicalypse body to an IGDB endpoint.
 * @see https://api-docs.igdb.com/#protocol
 */
export const igdbRequest = async <T>(
  endpoint: string,
  apicalypseBody: string,
  revalidateSeconds = IGDB_REVALIDATE_SECONDS,
  options: IgdbRequestOptions = {},
): Promise<T | null> => {
  const clientId = getTwitchClientId();
  if (!clientId) {
    return null;
  }

  const maxAttempts = options.maxAttempts ?? IGDB_FETCH_MAX_ATTEMPTS;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const token = await getIgdbAccessToken();
    if (!token) {
      return null;
    }

    try {
      const res = await fetch(`${IGDB_BASE}/${endpoint.replace(/^\//, "")}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Client-ID": clientId,
          Authorization: `Bearer ${token}`,
          "Content-Type": "text/plain",
        },
        body: apicalypseBody,
        next: { revalidate: revalidateSeconds },
        ...(options.timeoutMs
          ? { signal: AbortSignal.timeout(options.timeoutMs) }
          : {}),
      });

      if (res.ok) {
        return (await res.json()) as T;
      }

      if (
        !isTransientStatus(res.status) ||
        attempt === maxAttempts
      ) {
        return null;
      }
    } catch {
      if (attempt === maxAttempts) {
        return null;
      }
    }

    await sleep(250 * attempt);
  }

  return null;
};
