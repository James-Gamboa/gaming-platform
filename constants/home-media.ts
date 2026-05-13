/**
 * Static media paths for the Home page (exported from Figma via PNG).
 * PNG is used here because the design pipeline exports raster assets as PNG.
 */
export const HOME_MEDIA = {
  hero: {
    joystick: "/images/home/hero-joystick.png",
    servicesBackdrop: "/images/home/services-hero-bg.png",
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
  engines: {
    unreal: "/images/home/logo-unreal.png",
    unity: "/images/home/logo-unity.png",
    cryengine: "/images/home/logo-cryengine.png",
  },
} as const;
