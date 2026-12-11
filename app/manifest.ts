import type { MetadataRoute } from "next";

import enMessages from "@/lang/messages/en.json";

const manifest = (): MetadataRoute.Manifest => ({
  name: "Lootwire",
  short_name: "Lootwire",
  description: enMessages.home.meta.description,
  start_url: "/",
  display: "standalone",
  background_color: "#0a0b0d",
  theme_color: "#0a0b0d",
  icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
});

export default manifest;
