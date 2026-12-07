import { unstable_cache } from "next/cache";
import { ALL_LATAM_DESTINATIONS, COUNTRIES_DATA } from "@/data/countries";
import {
  DEMO_ADMIN_APPLICATIONS,
  MUCHICARD_BENEFITS_DATA,
  SAFETY_WARNINGS_DATA,
} from "@/data/muchicard";
import {
  COMMUNITY_GUIDES_DATA,
  CURRENCY_RATES_DATA,
  HOT_UPDATES_DATA,
  PARTNER_TOOLS_DATA,
} from "@/data/partners-and-updates";
import { CACHE_REVALIDATE_SECONDS, CACHE_TAGS } from "@/lib/cache";
import type {
  CommunityGuideLink,
  Country,
  CountrySummary,
  CurrencyRate,
  HotUpdate,
  MuchicardApplication,
  MuchicardBenefit,
  PartnerTool,
  QuickSearchItem,
  SafetyWarning,
  UnseededCountryMeta,
} from "@/types/muchiler";

/**
 * Unified Data Repository Layer.
 * In this POC phase, these functions return structured real Muchiler data locally,
 * wrapped in Next.js `unstable_cache` with tagged ISR keys.
 * In Production, only the inner queries swap to Supabase (`@supabase/ssr`) with RLS,
 * leaving all caching, App Router pages, and UI components 100% untouched.
 */

export const getCountries = unstable_cache(
  async (): Promise<CountrySummary[]> =>
    COUNTRIES_DATA.map((c) => ({
      slug: c.slug,
      legacyUrl: c.legacyUrl,
      nameHe: c.nameHe,
      nameEn: c.nameEn,
      flag: c.flag,
      region: c.region,
      regionLabel: c.regionLabel,
      tagline: c.tagline,
      heroPalette: c.heroPalette,
      bestSeason: c.bestSeason,
      shortSeason: c.shortSeason,
      currencyName: c.currencyName,
      currencyCode: c.currencyCode,
      visaSummary: c.visaSummary,
      zeroFeeAtms: c.zeroFeeAtms,
      whatsappGroupUrl: c.whatsappGroupUrl,
      benefitsCount: c.benefitsCount,
      isFullGuideReady: c.isFullGuideReady,
      highlights: c.highlights,
    })),
  ["muchiler:countries"],
  {
    revalidate: CACHE_REVALIDATE_SECONDS,
    tags: [CACHE_TAGS.countries],
  }
);

export async function getCountryBySlug(slug: string): Promise<Country | null> {
  const normalized = slug.toLowerCase();
  return unstable_cache(
    async () => COUNTRIES_DATA.find((c) => c.slug === normalized) ?? null,
    ["muchiler:country", normalized],
    {
      revalidate: CACHE_REVALIDATE_SECONDS,
      tags: [CACHE_TAGS.countries, CACHE_TAGS.country(normalized)],
    }
  )();
}

export function getUnseededCountryMeta(
  slug: string
): UnseededCountryMeta | null {
  return ALL_LATAM_DESTINATIONS[slug.toLowerCase()] ?? null;
}

export function getAllLatamDestinations(): UnseededCountryMeta[] {
  return Object.values(ALL_LATAM_DESTINATIONS);
}

export const getMuchicardBenefits = unstable_cache(
  async (): Promise<MuchicardBenefit[]> => MUCHICARD_BENEFITS_DATA,
  ["muchiler:muchicard:benefits"],
  {
    revalidate: CACHE_REVALIDATE_SECONDS,
    tags: [CACHE_TAGS.muchicard],
  }
);

export async function getSafetyWarnings(
  countrySlug?: string
): Promise<SafetyWarning[]> {
  const normalized =
    !countrySlug || countrySlug === "all" ? "all" : countrySlug.toLowerCase();
  const tags =
    normalized === "all"
      ? [CACHE_TAGS.muchicard]
      : [CACHE_TAGS.muchicard, CACHE_TAGS.muchicardCountry(normalized)];

  return unstable_cache(
    async () =>
      normalized === "all"
        ? SAFETY_WARNINGS_DATA
        : SAFETY_WARNINGS_DATA.filter((w) => w.countrySlug === normalized),
    ["muchiler:muchicard:warnings", normalized],
    {
      revalidate: CACHE_REVALIDATE_SECONDS,
      tags,
    }
  )();
}

export const getPartnerTools = unstable_cache(
  async (): Promise<PartnerTool[]> => PARTNER_TOOLS_DATA,
  ["muchiler:tools:partners"],
  {
    revalidate: CACHE_REVALIDATE_SECONDS,
    tags: [CACHE_TAGS.tools],
  }
);

export const getHotUpdates = unstable_cache(
  async (): Promise<HotUpdate[]> => HOT_UPDATES_DATA,
  ["muchiler:tools:updates"],
  {
    revalidate: CACHE_REVALIDATE_SECONDS,
    tags: [CACHE_TAGS.tools, CACHE_TAGS.updates],
  }
);

export const getCommunityGuides = unstable_cache(
  async (): Promise<CommunityGuideLink[]> => COMMUNITY_GUIDES_DATA,
  ["muchiler:community:guides"],
  {
    revalidate: CACHE_REVALIDATE_SECONDS,
    tags: [CACHE_TAGS.tools, CACHE_TAGS.updates],
  }
);

export const getCurrencyRates = unstable_cache(
  async (): Promise<CurrencyRate[]> => CURRENCY_RATES_DATA,
  ["muchiler:tools:rates"],
  {
    revalidate: CACHE_REVALIDATE_SECONDS,
    tags: [CACHE_TAGS.tools, CACHE_TAGS.rates],
  }
);

export async function getDemoAdminApplications(): Promise<
  MuchicardApplication[]
> {
  return DEMO_ADMIN_APPLICATIONS;
}

export const getQuickSearchIndex = unstable_cache(
  async (): Promise<QuickSearchItem[]> => {
    const items: QuickSearchItem[] = [];

    for (const country of COUNTRIES_DATA) {
      items.push({
        id: `country-${country.slug}`,
        kind: "country",
        title: `מדריך ${country.nameHe}`,
        subtitle: country.isFullGuideReady
          ? "מדריך מלא חי • 6 פרקים"
          : `מעל ${country.benefitsCount} הטבות • ${country.regionLabel}`,
        badge: country.isFullGuideReady ? "מדריך מלא" : "יעד מרכזי",
        href: `/countries/${country.slug}`,
        keywords: `${country.nameHe} ${country.nameEn} ${country.regionLabel} ${country.highlights.join(" ")}`,
        countrySlug: country.slug,
        countryNameHe: country.nameHe,
        isFullGuideReady: country.isFullGuideReady,
      });

      for (const chapter of country.chapters) {
        const subHeadingKeywords = chapter.subSections.map(
          (s) => s.originalHeading
        );
        const collapsibleKeywords = chapter.subSections.flatMap((s) =>
          (s.collapsibleItems ?? []).map((item) =>
            item.title
              .replace(/\(\s*\[[^\]]+\]\([^)]+\)\s*\)/g, "")
              .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
              .trim()
          )
        );
        items.push({
          id: `guide-${country.slug}-${chapter.id}`,
          kind: "guide",
          title: chapter.title,
          subtitle: `מדריך ${country.nameHe} • ${chapter.shortLabel}`,
          href: `/countries/${country.slug}#${chapter.id}`,
          keywords: `${country.nameHe} ${country.nameEn} ${chapter.title} ${chapter.shortLabel} ${subHeadingKeywords.join(" ")} ${collapsibleKeywords.join(" ")}`.trim(),
          countrySlug: country.slug,
          countryNameHe: country.nameHe,
        });
      }
    }

    for (const extra of Object.values(ALL_LATAM_DESTINATIONS)) {
      items.push({
        id: `extra-${extra.slug}`,
        kind: "country",
        title: `מדריך ${extra.nameHe}`,
        subtitle: extra.tagline ?? extra.regionLabel,
        href: `/countries/${extra.slug}`,
        keywords: `${extra.nameHe} ${extra.nameEn} ${extra.regionLabel} ${
          extra.highlights?.join(" ") ?? ""
        }`.trim(),
        countrySlug: extra.slug,
        countryNameHe: extra.nameHe,
        isFullGuideReady: false,
      });
    }

    for (const b of MUCHICARD_BENEFITS_DATA) {
      items.push({
        id: `benefit-${b.id}`,
        kind: "benefit",
        title: `${b.nameHe} • ${b.city}`,
        subtitle: `מוצ׳יקארד ${b.countryNameHe} • ${b.categoryLabel}`,
        badge: b.discountBadge,
        href: `/muchicard/${b.countrySlug}?q=${encodeURIComponent(b.nameHe)}`,
        keywords: `${b.nameHe} ${b.nameEn} ${b.city} ${b.countryNameHe} ${b.categoryLabel} ${
          b.isKosherFriendly ? "כשר חבד שבת מסעדה אוכל" : ""
        } ${b.whatsappLang === "he" ? "עברית מענה בעברית" : ""}`.trim(),
        countrySlug: b.countrySlug,
        countryNameHe: b.countryNameHe,
        city: b.city,
        whatsappLang: b.whatsappLang,
        isKosherFriendly: Boolean(b.isKosherFriendly),
      });
    }

    for (const w of SAFETY_WARNINGS_DATA) {
      items.push({
        id: `warning-${w.id}`,
        kind: "warning",
        title: w.title,
        subtitle: `אזהרת בטיחות • ${w.countryNameHe} • ${w.city}`,
        badge: w.severity === "critical" ? "אזהרה קריטית" : "דיס-המלצה",
        href: "/community#warnings",
        keywords: `${w.title} ${w.city} ${w.countryNameHe} אזהרה דיס המלצה בטיחות להזהר`,
        countrySlug: w.countrySlug,
        countryNameHe: w.countryNameHe,
        city: w.city,
      });
    }

    for (const t of PARTNER_TOOLS_DATA) {
      const toolHref =
        t.id === "whatsapp-hub"
          ? "/community#whatsapp"
          : t.href.startsWith("http")
            ? `/tools#${t.id}`
            : t.href;
      items.push({
        id: `tool-${t.id}`,
        kind: "tool",
        title: t.name,
        subtitle: t.tagline,
        badge: t.badge,
        href: toolHref,
        keywords: `${t.name} ${t.shortTitle} ${t.tagline} ${t.badge} ${t.couponCode ?? ""}`.trim(),
      });
    }

    items.push({
      id: "community-hub",
      kind: "tool",
      title: "קבוצות וואטסאפ, עדכוני שטח ומדריכים",
      subtitle:
        "ערוץ העדכונים הרשמי, קהילת הפייסבוק, מבזקי שטח, אזהרות ודיס-המלצות וצור קשר",
      badge: "קהילה",
      href: "/community",
      keywords:
        "קהילה קבוצות וואטסאפ פייסבוק מבזקים עדכונים אזהרות דיס-המלצות מדריכים אודות צור קשר",
    });

    return items;
  },
  ["muchiler:search-index"],
  {
    revalidate: CACHE_REVALIDATE_SECONDS,
    tags: [
      CACHE_TAGS.searchIndex,
      CACHE_TAGS.countries,
      CACHE_TAGS.muchicard,
      CACHE_TAGS.tools,
    ],
  }
);
