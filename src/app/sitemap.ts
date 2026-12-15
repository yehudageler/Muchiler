import type { MetadataRoute } from "next";
import {
  getAllLatamDestinations,
  getCountries,
  getMuchicardCountrySummaries,
} from "@/lib/data";
import { SITE_LAST_MODIFIED, SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;
  const [countries, muchicardSummaries] = await Promise.all([
    getCountries(),
    getMuchicardCountrySummaries(),
  ]);
  const extraDestinations = getAllLatamDestinations();
  const muchicardCountries = muchicardSummaries
    .filter((c) => c.isMuchiCardLive)
    .map((c) => c.slug);

  const routes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/countries`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/muchicard`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tools`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/community`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/accessibility`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];

  for (const c of countries) {
    routes.push({
      url: `${baseUrl}/countries/${c.slug}`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  for (const dest of extraDestinations) {
    routes.push({
      url: `${baseUrl}/countries/${dest.slug}`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.75,
    });
  }

  for (const countrySlug of muchicardCountries) {
    routes.push({
      url: `${baseUrl}/muchicard/${countrySlug}`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
    });
  }

  return routes;
}
