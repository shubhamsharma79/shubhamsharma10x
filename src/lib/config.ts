const FALLBACK_SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://shubhamsharma10x.vercel.app";

function normalizeUrl(raw: string | undefined): string {
  const val = (raw ?? "").trim();
  if (!val) return FALLBACK_SITE_URL;
  return val.replace(/\/+$/, "");
}

/**
 * Single setting for canonical URL, Open Graph, Twitter cards, sitemap.xml, robots.txt, and JSON-LD.
 * Override via SITE_URL in Vercel / hosting Environment Variables whenever your domain changes.
 */
export const SITE_URL = normalizeUrl(
  process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL
);

export const FORMSPREE_ID = (process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "").trim();
export const FORMSPREE_ENDPOINT = FORMSPREE_ID
  ? `https://formspree.io/f/${FORMSPREE_ID}`
  : "";

export const BUILD_YEAR = new Date().getFullYear();
