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
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.rawg.io",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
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
      ["esports", "esports"],
      ["guides", "community"],
      ["top-games", "top-games"],
      ["releases", "new-releases"],
      ["community", "community"],
    ];

    return deskByLegacySegment.map(([segment, desk]) => ({
      source: `/:locale/${segment}`,
      destination: `/:locale/explore?desk=${desk}`,
      permanent: true,
    }));
  },
};

module.exports = nextConfig;
