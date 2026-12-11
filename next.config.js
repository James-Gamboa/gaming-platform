/** @type {import("next").NextConfig} */
const steamImageHosts = [
  "cdn.cloudflare.steamstatic.com",
  "cdn.akamai.steamstatic.com",
  "shared.akamai.steamstatic.com",
  "community.cloudflare.steamstatic.com",
  "community.akamai.steamstatic.com",
  "shared.fastly.steamstatic.com",
  "community.fastly.steamstatic.com",
  "steamcdn-a.akamaihd.net",
  "steamuserimages-a.akamaihd.net",
  "media.steampowered.com",
  "store.steampowered.com",
  "clan.fastly.steamstatic.com",
  "clan.akamai.steamstatic.com",
  "clan.cloudflare.steamstatic.com",
];

const nextConfig = {
  turbopack: {
    resolveAlias: {
      "@": ".",
    },
  },
  images: {
    qualities: [75, 90, 92],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920, 2048],
    imageSizes: [128, 256, 384, 512, 640, 750, 828, 1080, 1200, 1440],
    minimumCacheTTL: 60 * 60 * 24,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.igdb.com",
        pathname: "/igdb/image/upload/**",
      },
      {
        protocol: "https",
        hostname: "img.youtube.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "static-cdn.jtvnw.net",
        pathname: "/ttv-boxart/**",
      },
      {
        protocol: "https",
        hostname: "www.cheapshark.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn1.epicgames.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn2.unrealengine.com",
        pathname: "/**",
      },
      ...steamImageHosts.map((hostname) => ({
        protocol: "https",
        hostname,
        pathname: "/**",
      })),
    ],
  },
  async redirects() {
    const deskByLegacySegment = [
      ["trending", "trends"],
      ["reviews", "top-games"],
      ["upcoming", "new-releases"],
      ["esports", "trends"],
      ["guides", "top-games"],
      ["top-games", "top-games"],
      ["releases", "new-releases"],
      ["community", "trends"],
    ];

    return deskByLegacySegment.map(([segment, desk]) => ({
      source: `/:locale/${segment}`,
      destination: `/:locale/explore?desk=${desk}`,
      permanent: true,
    }));
  },
};

module.exports = nextConfig;
