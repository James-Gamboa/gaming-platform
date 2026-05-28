import { HOME_MEDIA } from "@/constants/home-media";
import type { Locale } from "@/lang/locales";
import type { NewReleaseGameCard } from "@/types/new-release-game";

const DEFAULT_EN: Array<{
  title: string;
  genres: string[];
  releasedLabel: string;
  statusChip: NewReleaseGameCard["statusChip"];
}> = [
  {
    title: "Starforge Arena",
    genres: ["Action", "Competitive"],
    releasedLabel: "May 2025",
    statusChip: "justReleased",
  },
  {
    title: "Driftworlds",
    genres: ["RPG", "Open world"],
    releasedLabel: "Apr 2025",
    statusChip: "trending",
  },
  {
    title: "Signal Nine",
    genres: ["Sci‑Fi", "Narrative"],
    releasedLabel: "Mar 2025",
    statusChip: "new",
  },
  {
    title: "Emberline Tactics",
    genres: ["Strategy", "Co‑op"],
    releasedLabel: "Feb 2025",
    statusChip: "mostPlayed",
  },
  {
    title: "Pulse Circuit",
    genres: ["Arcade", "Rhythm"],
    releasedLabel: "May 2025",
    statusChip: "availableToday",
  },
  {
    title: "Ironhaven",
    genres: ["Shooter", "Extraction"],
    releasedLabel: "Jan 2025",
    statusChip: "trending",
  },
  {
    title: "Neon Drift",
    genres: ["Racing", "Arcade"],
    releasedLabel: "Jun 2025",
    statusChip: "comingSoon",
  },
  {
    title: "Void Protocol",
    genres: ["Horror", "Survival"],
    releasedLabel: "Jul 2025",
    statusChip: "new",
  },
];

const DEFAULT_ES: Array<{
  title: string;
  genres: string[];
  releasedLabel: string;
  statusChip: NewReleaseGameCard["statusChip"];
}> = [
  {
    title: "Starforge Arena",
    genres: ["Acción", "Competitivo"],
    releasedLabel: "may 2025",
    statusChip: "justReleased",
  },
  {
    title: "Driftworlds",
    genres: ["RPG", "Mundo abierto"],
    releasedLabel: "abr 2025",
    statusChip: "trending",
  },
  {
    title: "Signal Nine",
    genres: ["Ciencia ficción", "Narrativa"],
    releasedLabel: "mar 2025",
    statusChip: "new",
  },
  {
    title: "Emberline Tactics",
    genres: ["Estrategia", "Cooperativo"],
    releasedLabel: "feb 2025",
    statusChip: "mostPlayed",
  },
  {
    title: "Pulse Circuit",
    genres: ["Arcade", "Ritmo"],
    releasedLabel: "may 2025",
    statusChip: "availableToday",
  },
  {
    title: "Ironhaven",
    genres: ["Shooter", "Extracción"],
    releasedLabel: "ene 2025",
    statusChip: "trending",
  },
  {
    title: "Neon Drift",
    genres: ["Carreras", "Arcade"],
    releasedLabel: "jun 2025",
    statusChip: "comingSoon",
  },
  {
    title: "Void Protocol",
    genres: ["Terror", "Supervivencia"],
    releasedLabel: "jul 2025",
    statusChip: "new",
  },
];

const DEFAULT_GAME_COUNT = 16;

export const getDefaultNewReleaseGames = (
  locale: Locale,
  cardPrefix: string,
): NewReleaseGameCard[] => {
  const copy = locale === "es" ? DEFAULT_ES : DEFAULT_EN;
  const projects = HOME_MEDIA.projects;
  return Array.from({ length: DEFAULT_GAME_COUNT }, (_, index) => {
    const item = copy[index] ?? copy[0];
    const src = projects[index % projects.length];
    return {
      id: `default-new-release-${index}`,
      title: item.title,
      href: `/${locale}#new-releases`,
      coverSrc: src,
      coverAlt: `${cardPrefix}: ${item.title}`,
      genres: item.genres,
      released: null,
      releasedLabel: item.releasedLabel,
      metacritic: index === 0 ? 88 : index % 2 === 0 ? 76 : null,
      playtimeHours:
        index === 0 ? 0 : index % 3 === 1 ? 24 : index % 3 === 2 ? 42 : 0,
      rating: 4.2 - index * 0.1,
      ratingsCount: 12_400 - index * 900,
      ratingsCountLabel: locale === "es" ? "12 mil" : "12K",
      statusChip: item.statusChip,
      layout: index === 0 ? "featured" : "standard",
    };
  });
};
