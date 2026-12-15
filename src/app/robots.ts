import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (process.env.ALLOW_INDEXING !== "true") {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  const baseUrl = SITE_URL;
  const DISALLOW_PATHS = ["/admin", "/api/", "/design-lab"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW_PATHS,
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: DISALLOW_PATHS,
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
        disallow: DISALLOW_PATHS,
      },
      {
        userAgent: "Claude-SearchBot",
        allow: "/",
        disallow: DISALLOW_PATHS,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
