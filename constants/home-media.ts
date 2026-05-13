/**
 * Static media paths for the Home page (exported from Figma via PNG).
 * PNG is used here because the design pipeline exports raster assets as PNG.
 */
export const HOME_MEDIA = {
  hero: {
    /** Wide featured art (Figma Rectangle 4) — placed after story, before services. */
    featuredSpotlight: "/images/home/featured-spotlight.png",
  },
  trending: [
    "/images/home/trending-1.png",
    "/images/home/trending-2.png",
    "/images/home/trending-3.png",
    "/images/home/trending-4.png",
  ],
  projects: [
    "/images/home/project-1.png",
    "/images/home/project-2.png",
    "/images/home/project-3.png",
    "/images/home/project-4.png",
    "/images/home/project-5.png",
    "/images/home/project-6.png",
  ],
} as const;
