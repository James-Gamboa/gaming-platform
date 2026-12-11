import "server-only";

import { z } from "zod";

import { getIgdbAccessToken } from "@/lib/igdb/igdb-auth";
import { getTwitchClientId } from "@/lib/igdb/igdb-credentials";
import { fetchJson } from "@/lib/live-sources/fetch-json";

const HELIX = "https://api.twitch.tv/helix";
const REVALIDATE_SECONDS = 300;
const BOX_ART_SIZE = { width: 285, height: 380 } as const;

export type TwitchTopGame = {
  id: string;
  name: string;
  boxArtUrl: string;
  /** Viewers across the top live streams of this game; null when unavailable. */
  viewerCount: number | null;
};

const topGamesSchema = z.object({
  data: z.array(
    z.object({
      id: z.string().min(1),
      name: z.string().min(1),
      box_art_url: z.string().min(1),
    }),
  ),
});

const streamsSchema = z.object({
  data: z.array(
    z.object({
      game_id: z.string(),
      viewer_count: z.number().nonnegative(),
    }),
  ),
});

const resolveBoxArt = (template: string): string | null => {
  const url = template
    .replace("{width}", String(BOX_ART_SIZE.width))
    .replace("{height}", String(BOX_ART_SIZE.height));
  return url.startsWith("https://") ? url : null;
};

/**
 * Top Twitch categories with a live viewer count (two Helix requests).
 * Viewer totals sum the 100 most-watched live streams of those games, so
 * they are a floor rather than an exact total. Returns [] without credentials.
 */
export const fetchTwitchTopGames = async (
  limit = 12,
): Promise<TwitchTopGame[]> => {
  const clientId = getTwitchClientId();
  const token = await getIgdbAccessToken({ timeoutMs: 6000 });
  if (!clientId || !token) {
    return [];
  }

  const headers = { "Client-Id": clientId, Authorization: `Bearer ${token}` };

  const topRaw = await fetchJson(`${HELIX}/games/top?first=${limit}`, {
    revalidate: REVALIDATE_SECONDS,
    headers,
  });
  const top = topGamesSchema.safeParse(topRaw);
  if (!top.success || top.data.data.length === 0) {
    return [];
  }

  const games = top.data.data;
  const streamsUrl = new URL(`${HELIX}/streams`);
  streamsUrl.searchParams.set("first", "100");
  for (const game of games) {
    streamsUrl.searchParams.append("game_id", game.id);
  }

  const streamsRaw = await fetchJson(streamsUrl.toString(), {
    revalidate: REVALIDATE_SECONDS,
    headers,
  });
  const streams = streamsSchema.safeParse(streamsRaw);
  const viewersByGame = new Map<string, number>();
  if (streams.success) {
    for (const stream of streams.data.data) {
      viewersByGame.set(
        stream.game_id,
        (viewersByGame.get(stream.game_id) ?? 0) + stream.viewer_count,
      );
    }
  }

  return games.flatMap((game) => {
    const boxArtUrl = resolveBoxArt(game.box_art_url);
    if (!boxArtUrl) {
      return [];
    }
    const viewers = viewersByGame.get(game.id);
    return [
      {
        id: game.id,
        name: game.name,
        boxArtUrl,
        viewerCount: viewers && viewers > 0 ? viewers : null,
      },
    ];
  });
};
