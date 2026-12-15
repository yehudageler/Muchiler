export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://muchiler.vercel.app")
).replace(/\/+$/, "");

export const SITE_LAST_MODIFIED = new Date("2026-12-14T00:00:00.000Z");
