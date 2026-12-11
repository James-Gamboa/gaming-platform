import "server-only";

import { z } from "zod";

import { fetchJson } from "@/lib/live-sources/fetch-json";

const ENDPOINT =
  "https://store-site-backend-static-ipv4.ak.epicgames.com/freeGamesPromotions?locale=en-US&country=US";
const REVALIDATE_SECONDS = 3600;
/** Upcoming freebies further out than this are not "next week". */
const UPCOMING_WINDOW_MS = 10 * 24 * 60 * 60 * 1000;

export type EpicFreeGame = {
  id: string;
  title: string;
  imageSrc: string;
  href: string;
  status: "active" | "upcoming";
  /** ISO date the giveaway starts. */
  startsAt: string;
  /** ISO date the giveaway ends. */
  endsAt: string;
};

const windowSchema = z.object({
  startDate: z.string(),
  endDate: z.string(),
  discountSetting: z.object({ discountPercentage: z.number() }),
});

const offerGroupSchema = z.object({
  promotionalOffers: z.array(windowSchema),
});

const elementSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  productSlug: z.string().nullish(),
  offerMappings: z
    .array(z.object({ pageSlug: z.string().nullish() }))
    .nullish(),
  keyImages: z.array(z.object({ type: z.string(), url: z.string() })).nullish(),
  promotions: z
    .object({
      promotionalOffers: z.array(offerGroupSchema).nullish(),
      upcomingPromotionalOffers: z.array(offerGroupSchema).nullish(),
    })
    .nullish(),
});

const responseSchema = z.object({
  data: z.object({
    Catalog: z.object({
      searchStore: z.object({ elements: z.array(z.unknown()) }),
    }),
  }),
});

type Element = z.infer<typeof elementSchema>;
type OfferWindow = z.infer<typeof windowSchema>;

const SLUG_PATTERN = /^[a-z0-9][a-z0-9/_-]*$/i;

const pickSlug = (element: Element): string | null => {
  const candidates = [
    ...(element.offerMappings ?? []).map((m) => m.pageSlug),
    element.productSlug,
  ];
  const slug = candidates.find(
    (value): value is string => !!value && SLUG_PATTERN.test(value),
  );
  return slug ?? null;
};

const pickImage = (element: Element): string | null => {
  const images = element.keyImages ?? [];
  const preferred = ["OfferImageWide", "DieselStoreFrontWide", "Thumbnail"];
  for (const type of preferred) {
    const match = images.find(
      (image) => image.type === type && image.url.startsWith("https://"),
    );
    if (match) {
      return match.url;
    }
  }
  return null;
};

/** Epic encodes a 100% discount as `discountPercentage: 0`. */
const freeWindows = (
  groups: z.infer<typeof offerGroupSchema>[] | null | undefined,
): OfferWindow[] =>
  (groups ?? [])
    .flatMap((group) => group.promotionalOffers)
    .filter((w) => w.discountSetting.discountPercentage === 0);

/** Epic Games Store free games: active now plus those starting within ~a week. */
export const fetchEpicFreeGames = async (): Promise<EpicFreeGame[]> => {
  const raw = await fetchJson(ENDPOINT, { revalidate: REVALIDATE_SECONDS });
  const parsed = responseSchema.safeParse(raw);
  if (!parsed.success) {
    return [];
  }

  const now = Date.now();
  const games: EpicFreeGame[] = [];

  for (const item of parsed.data.data.Catalog.searchStore.elements) {
    const element = elementSchema.safeParse(item);
    if (!element.success) {
      continue;
    }
    const { data } = element;
    const slug = pickSlug(data);
    const imageSrc = pickImage(data);
    if (!slug || !imageSrc) {
      continue;
    }

    const active = freeWindows(data.promotions?.promotionalOffers).find(
      (w) => Date.parse(w.startDate) <= now && now < Date.parse(w.endDate),
    );
    const upcoming = freeWindows(data.promotions?.upcomingPromotionalOffers)
      .filter((w) => {
        const start = Date.parse(w.startDate);
        return start > now && start - now <= UPCOMING_WINDOW_MS;
      })
      .sort((a, b) => Date.parse(a.startDate) - Date.parse(b.startDate))[0];

    const offer = active ?? upcoming;
    if (!offer) {
      continue;
    }

    games.push({
      id: data.id,
      title: data.title,
      imageSrc,
      href: `https://store.epicgames.com/p/${slug}`,
      status: active ? "active" : "upcoming",
      startsAt: offer.startDate,
      endsAt: offer.endDate,
    });
  }

  // Active giveaways first, then upcoming by start date.
  return games.sort(
    (a, b) =>
      Number(b.status === "active") - Number(a.status === "active") ||
      Date.parse(a.startsAt) - Date.parse(b.startsAt),
  );
};
