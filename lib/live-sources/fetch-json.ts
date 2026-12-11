import "server-only";

/** Identifies Jamesplay to third-party APIs (CheapShark rejects generic agents). */
// nosemgrep: ajinabraham.njsscan.generic.hardcoded_secrets.node_username -- public client identifier, not a credential
export const JAMESPLAY_USER_AGENT = "Jamesplay/1.0 (gaming news site)";

const DEFAULT_TIMEOUT_MS = 6000;

type FetchJsonOptions = {
  /** ISR cache window in seconds. */
  revalidate: number;
  headers?: Record<string, string>;
  timeoutMs?: number;
};

/**
 * Server-side JSON GET with a timeout and ISR caching.
 * Returns `null` on any network, status, or parse failure so callers can degrade.
 * Callers must validate the returned value (it is `unknown` on purpose).
 */
export const fetchJson = async (
  url: string,
  { revalidate, headers, timeoutMs = DEFAULT_TIMEOUT_MS }: FetchJsonOptions,
): Promise<unknown | null> => {
  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": JAMESPLAY_USER_AGENT,
        ...headers,
      },
      next: { revalidate },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!response.ok) {
      return null;
    }
    return (await response.json()) as unknown;
  } catch {
    return null;
  }
};
