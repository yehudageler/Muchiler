import { revalidatePath, revalidateTag } from "next/cache";

export const CACHE_REVALIDATE_SECONDS = 3600;

export const CACHE_TAGS = {
  countries: "countries",
  country: (slug: string) => `country-${slug.toLowerCase()}`,
  muchicard: "muchicard",
  muchicardCountry: (slug: string) => `muchicard-${slug.toLowerCase()}`,
  tools: "tools",
  updates: "updates",
  rates: "rates",
  searchIndex: "search-index",
} as const;

export interface RevalidateContentOptions {
  paths?: string[];
  tags?: string[];
  /**
   * When true, expires tagged cache entries immediately instead of
   * stale-while-revalidate ("max"). Useful for urgent admin publishes.
   */
  immediate?: boolean;
}

export interface RevalidateContentResult {
  revalidated: true;
  paths: string[];
  tags: string[];
  timestamp: string;
}

const VALID_TAG_RE = /^[a-zA-Z0-9:_-]{1,256}$/;

/**
 * Revalidates Next.js ISR pages and tagged cache entries on demand.
 * Intended for Server Actions in /admin and protected webhook handlers.
 */
export function revalidateContent(
  options: RevalidateContentOptions
): RevalidateContentResult {
  const validPaths = Array.from(
    new Set(
      (options.paths ?? [])
        .map((p) => p.trim())
        .filter((p) => p.startsWith("/"))
    )
  );

  const validTags = Array.from(
    new Set(
      (options.tags ?? [])
        .map((t) => t.trim())
        .filter((t) => VALID_TAG_RE.test(t))
    )
  );

  for (const tag of validTags) {
    revalidateTag(tag, options.immediate ? { expire: 0 } : "max");
  }

  for (const path of validPaths) {
    revalidatePath(path);
  }

  return {
    revalidated: true,
    paths: validPaths,
    tags: validTags,
    timestamp: new Date().toISOString(),
  };
}
