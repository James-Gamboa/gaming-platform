import { HOME_MEDIA } from "@/constants/home-media";
import type { Locale } from "@/lang/locales";
import type { DiscoverGameCard } from "@/types/discover-game";

const DEFAULT_DISCOVER_EN: Array<{ title: string; subtitle: string }> = [
  { title: "Starforge Arena", subtitle: "Action · Competitive — 2025" },
  { title: "Driftworlds", subtitle: "RPG · Open world — 2025" },
  { title: "Signal Nine", subtitle: "Sci‑Fi · Narrative — 2024" },
  { title: "Emberline Tactics", subtitle: "Strategy · Co‑op — 2024" },
  { title: "Pulse Circuit", subtitle: "Arcade · Rhythm — 2025" },
  { title: "Ironhaven", subtitle: "Shooter · Extraction — 2024" },
];

const DEFAULT_DISCOVER_ES: Array<{ title: string; subtitle: string }> = [
  { title: "Starforge Arena", subtitle: "Acción · Competitivo — 2025" },
  { title: "Driftworlds", subtitle: "RPG · Mundo abierto — 2025" },
  { title: "Signal Nine", subtitle: "Ciencia ficción · Narrativa — 2024" },
  { title: "Emberline Tactics", subtitle: "Estrategia · Cooperativo — 2024" },
  { title: "Pulse Circuit", subtitle: "Arcade · Ritmo — 2025" },
  { title: "Ironhaven", subtitle: "Shooter · Extracción — 2024" },
];

export const getDefaultDiscoverGames = (
  locale: Locale,
  cardPrefix: string,
): DiscoverGameCard[] => {
  const copy = locale === "es" ? DEFAULT_DISCOVER_ES : DEFAULT_DISCOVER_EN;
  return HOME_MEDIA.projects.slice(0, 6).map((src, index) => {
    const item = copy[index] ?? copy[0];
    return {
      id: `default-discover-${index}`,
      title: item.title,
      subtitle: item.subtitle,
      coverSrc: src,
      coverAlt: `${cardPrefix}: ${item.title}`,
      href: `/${locale}#trending`,
    };
  });
};
