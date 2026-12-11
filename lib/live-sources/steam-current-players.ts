import "server-only";

import { z } from "zod";

import { fetchJson } from "@/lib/live-sources/fetch-json";

const ENDPOINT =
  "https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/";

const responseSchema = z.object({
  response: z.object({
    player_count: z.number().int().nonnegative().optional(),
    result: z.number(),
  }),
});

/** Current Steam players for an app (no key required). Null when unavailable. */
export const fetchSteamCurrentPlayers = async (
  appId: number | null | undefined,
): Promise<number | null> => {
  if (!appId || !Number.isInteger(appId) || appId <= 0) {
    return null;
  }

  const raw = await fetchJson(`${ENDPOINT}?appid=${appId}`, {
    revalidate: 600,
  });
  const parsed = responseSchema.safeParse(raw);
  if (!parsed.success) {
    return null;
  }

  const { result, player_count } = parsed.data.response;
  return result === 1 && typeof player_count === "number" ? player_count : null;
};
