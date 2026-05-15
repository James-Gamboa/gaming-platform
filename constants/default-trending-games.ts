import { HOME_MEDIA } from "@/constants/home-media";
import { buildHomeNavHref } from "@/lib/home-nav";
import type { Locale } from "@/lang/locales";
import type { TrendingGameCard } from "@/types/trending-game";

const DEFAULT_TITLES_EN = [
  "Aurora Protocol",
  "Neon Siege",
  "Void Runners",
  "Legends of Kael",
] as const;

const DEFAULT_TITLES_ES = [
  "Protocolo Aurora",
  "Asedio Neón",
  "Corredores del Vacío",
  "Leyendas de Kael",
] as const;

const DEFAULT_METRICS_EN = [
  "4.8 ★ · studio pick",
  "4.7 ★ · studio pick",
  "4.9 ★ · studio pick",
  "4.6 ★ · studio pick",
] as const;
const DEFAULT_METRICS_ES = [
  "4.8 ★ · selección",
  "4.7 ★ · selección",
  "4.9 ★ · selección",
  "4.6 ★ · selección",
] as const;

export const getDefaultTrendingGames = (
  cardImagePrefix: string,
  locale: Locale,
): TrendingGameCard[] => {
  const titles = locale === "es" ? DEFAULT_TITLES_ES : DEFAULT_TITLES_EN;
  const metrics = locale === "es" ? DEFAULT_METRICS_ES : DEFAULT_METRICS_EN;
  return HOME_MEDIA.trending.map((src, index) => ({
    id: `default-trending-${index}`,
    slug: `default-${index}`,
    title: titles[index] ?? titles[0],
    coverSrc: src,
    coverAlt: `${cardImagePrefix} ${index + 1}`,
    metricLabel: metrics[index] ?? metrics[0],
    href: buildHomeNavHref(locale, "trending"),
  }));
};
