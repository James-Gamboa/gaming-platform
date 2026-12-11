/**
 * Canonical site origin for metadata (OG, Twitter, alternates).
 * Set `NEXT_PUBLIC_SITE_URL` in production (e.g. https://jamesplay.gg).
 */
export const getSiteUrl = (): URL => {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.VERCEL_URL?.trim() ||
    "http://localhost:3000";
  const withProtocol = raw.startsWith("http") ? raw : `https://${raw}`;
  return new URL(
    withProtocol.endsWith("/") ? withProtocol.slice(0, -1) : withProtocol,
  );
};
