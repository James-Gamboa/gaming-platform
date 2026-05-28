import { NextResponse } from "next/server";
import { z } from "zod";

import { SEARCH_QUERY_API_MAX_LENGTH } from "@/lib/search/normalize-search-query";
import { searchPlatformCatalog } from "@/lib/rawg/rawg-catalog-search";

const searchQuerySchema = z.object({
  q: z.string().max(SEARCH_QUERY_API_MAX_LENGTH).optional(),
});

export const GET = async (request: Request) => {
  const { searchParams } = new URL(request.url);
  const parsed = searchQuerySchema.safeParse({
    q: searchParams.get("q") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid search query" },
      { status: 400 },
    );
  }

  const payload = await searchPlatformCatalog(parsed.data.q ?? "");
  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "private, no-cache",
    },
  });
};
