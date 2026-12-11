import "server-only";

import { z } from "zod";

import { fetchJson } from "@/lib/live-sources/fetch-json";

const API = "https://www.cheapshark.com/api/1.0";
const DEALS_REVALIDATE_SECONDS = 1800;
const STORES_REVALIDATE_SECONDS = 86_400;

export type CheapSharkDeal = {
  id: string;
  title: string;
  thumb: string;
  salePrice: number;
  normalPrice: number;
  /** Whole-number discount percentage. */
  savingsPercent: number;
  storeName: string | null;
  /** Outbound affiliate-style redirect that resolves the store URL. */
  href: string;
};

const numericString = z
  .string()
  .transform((value) => Number.parseFloat(value))
  .pipe(z.number().finite().nonnegative());

const dealSchema = z.object({
  dealID: z.string().regex(/^[A-Za-z0-9%._~-]+$/),
  title: z.string().min(1),
  storeID: z.string(),
  salePrice: numericString,
  normalPrice: numericString,
  savings: numericString,
  thumb: z.string().startsWith("https://"),
});

const storesSchema = z.array(
  z.object({ storeID: z.string(), storeName: z.string() }),
);

const fetchStoreNames = async (): Promise<Map<string, string>> => {
  const raw = await fetchJson(`${API}/stores`, {
    revalidate: STORES_REVALIDATE_SECONDS,
  });
  const parsed = storesSchema.safeParse(raw);
  return new Map(
    parsed.success ? parsed.data.map((s) => [s.storeID, s.storeName]) : [],
  );
};

/** Best-rated live deals from CheapShark (no key). Returns [] on any failure. */
export const fetchCheapSharkDeals = async (
  limit = 12,
): Promise<CheapSharkDeal[]> => {
  const [dealsRaw, storeNames] = await Promise.all([
    fetchJson(
      `${API}/deals?pageSize=${limit}&sortBy=Deal%20Rating&onSale=1`,
      { revalidate: DEALS_REVALIDATE_SECONDS },
    ),
    fetchStoreNames(),
  ]);

  if (!Array.isArray(dealsRaw)) {
    return [];
  }

  return dealsRaw.flatMap((item): CheapSharkDeal[] => {
    const parsed = dealSchema.safeParse(item);
    if (!parsed.success) {
      return [];
    }
    const deal = parsed.data;
    return [
      {
        id: deal.dealID,
        title: deal.title,
        thumb: deal.thumb,
        salePrice: deal.salePrice,
        normalPrice: deal.normalPrice,
        savingsPercent: Math.round(deal.savings),
        storeName: storeNames.get(deal.storeID) ?? null,
        href: `https://www.cheapshark.com/redirect?dealID=${deal.dealID}`,
      },
    ];
  });
};
