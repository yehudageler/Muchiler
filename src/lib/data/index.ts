import { unstable_cache } from "next/cache";
import { ALL_LATAM_DESTINATIONS, COUNTRIES_DATA } from "@/data/countries";
import { PERU_SUB_GUIDES } from "@/data/peru-sub-guides";
import {
  MUCHICARD_BENEFITS_DATA,
  MUCHICARD_FAQ_ITEMS,
  SAFETY_WARNINGS_DATA,
  type MuchicardFaqItem,
} from "@/data/muchicard";
import {
  COMMUNITY_GUIDES_DATA,
  CURRENCY_RATES_DATA,
  HOT_UPDATES_DATA,
  PARTNER_TOOLS_DATA,
} from "@/data/partners-and-updates";
import { CACHE_REVALIDATE_SECONDS, CACHE_TAGS } from "@/lib/cache";
import { formatHebrewUpdateDate } from "@/lib/utils";
import type {
  CommunityGuideLink,
  Country,
  CountrySummary,
  CurrencyRate,
  HotUpdate,
  MuchicardBenefit,
  MuchicardCountrySummary,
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
      guideTier: c.guideTier,
      isMuchiCardLive: c.isMuchiCardLive,
      highlights: c.highlights,
    })),
  ["muchiler:countries"],
  {
    revalidate: CACHE_REVALIDATE_SECONDS,
    tags: [CACHE_TAGS.countries],
  }
);

const getAllCountriesFull = unstable_cache(
  async (): Promise<Country[]> => COUNTRIES_DATA,
  ["muchiler:countries:full"],
  {
    revalidate: CACHE_REVALIDATE_SECONDS,
    tags: [CACHE_TAGS.countries],
  }
);

// Uses module-level cache instead of per-slug unstable_cache keys so arbitrary 404 probes
// cannot bloat memory. When swapping to Payload/Supabase, validate slug against known slugs first.
export async function getCountryBySlug(slug: string): Promise<Country | null> {
  const normalized = slug.toLowerCase();
  const countries = await getAllCountriesFull();
  return countries.find((c) => c.slug === normalized) ?? null;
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

export async function getMuchicardBenefitsByCountry(
  countrySlug: string
): Promise<MuchicardBenefit[]> {
  const normalized = countrySlug.toLowerCase();
  const benefits = await getMuchicardBenefits();
  return benefits.filter((b) => b.countrySlug === normalized);
}

const FEATURED_MUCHICARD_EXTRA_SLUGS = [
  "chile",
  "ecuador",
  "costa-rica",
  "guatemala",
] as const;

export const getMuchicardCountrySummaries = unstable_cache(
  async (): Promise<MuchicardCountrySummary[]> => {
    const counts = new Map<string, number>();
    for (const b of MUCHICARD_BENEFITS_DATA) {
      counts.set(b.countrySlug, (counts.get(b.countrySlug) ?? 0) + 1);
    }

    const fromPrimary: MuchicardCountrySummary[] = COUNTRIES_DATA.map((c) => ({
      slug: c.slug,
      nameHe: c.nameHe,
      region: c.region,
      count: counts.get(c.slug) ?? 0,
      isMuchiCardLive: Boolean(c.isMuchiCardLive),
    }));

    const fromExtras: MuchicardCountrySummary[] = FEATURED_MUCHICARD_EXTRA_SLUGS
      .map((slug) => ALL_LATAM_DESTINATIONS[slug])
      .filter((d): d is UnseededCountryMeta => Boolean(d))
      .map((d) => ({
        slug: d.slug,
        nameHe: d.nameHe,
        region: d.region,
        count: counts.get(d.slug) ?? 0,
        isMuchiCardLive: false,
      }));

    return [...fromPrimary, ...fromExtras];
  },
  ["muchiler:muchicard:country-summaries"],
  {
    revalidate: CACHE_REVALIDATE_SECONDS,
    tags: [CACHE_TAGS.muchicard, CACHE_TAGS.countries],
  }
);

export const getMuchicardFaqItems = unstable_cache(
  async (): Promise<MuchicardFaqItem[]> => MUCHICARD_FAQ_ITEMS,
  ["muchiler:muchicard:faq"],
  {
    revalidate: CACHE_REVALIDATE_SECONDS,
    tags: [CACHE_TAGS.muchicard],
  }
);

const getAllSafetyWarnings = unstable_cache(
  async (): Promise<SafetyWarning[]> => SAFETY_WARNINGS_DATA,
  ["muchiler:muchicard:warnings"],
  {
    revalidate: CACHE_REVALIDATE_SECONDS,
    tags: [CACHE_TAGS.muchicard],
  }
);

export async function getSafetyWarnings(
  countrySlug?: string
): Promise<SafetyWarning[]> {
  const warnings = await getAllSafetyWarnings();
  if (!countrySlug || countrySlug === "all") {
    return warnings;
  }
  const normalized = countrySlug.toLowerCase();
  return warnings.filter((w) => w.countrySlug === normalized);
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

export const getQuickSearchIndex = unstable_cache(
  async (): Promise<QuickSearchItem[]> => {
    const items: QuickSearchItem[] = [];
    const liveMuchiCardSlugs = new Set(
      COUNTRIES_DATA.filter((c) => c.isMuchiCardLive).map((c) => c.slug)
    );

    for (const country of COUNTRIES_DATA) {
      items.push({
        id: `country-${country.slug}`,
        kind: "country",
        title: `מדריך ${country.nameHe}`,
        subtitle: country.isFullGuideReady
          ? "מדריך מלא חי • 6 פרקים"
          : `סקירת יעד • ${country.regionLabel}`,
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

    for (const sg of PERU_SUB_GUIDES) {
      items.push({
        id: `sub-guide-peru-${sg.id}`,
        kind: "guide",
        title: sg.title,
        subtitle: `מדריך פרו • ${sg.subtitle}`,
        href: "/countries/peru#sub-guides",
        keywords: `${sg.title} ${sg.subtitle} ${sg.categoryLabel ?? ""} פרו מדריך טרק יעד`.trim(),
        countrySlug: "peru",
        countryNameHe: "פרו",
      });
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
      if (!liveMuchiCardSlugs.has(b.countrySlug)) continue;
      items.push({
        id: `benefit-${b.id}`,
        kind: "benefit",
        title: `${b.nameHe} • ${b.city}`,
        subtitle: `מוצ׳יקארד ${b.countryNameHe} • ${b.categoryLabel}`,
        badge: b.discountBadge,
        href: `/muchicard/${b.countrySlug}?benefit=${encodeURIComponent(b.id)}`,
        keywords: `${b.nameHe} ${b.nameEn} ${b.city} ${b.countryNameHe} ${b.categoryLabel} ${
          b.isKosherFriendly ? "כשר חבד שבת מסעדה אוכל" : ""
        } ${b.whatsappLang === "he" ? "עברית מענה בעברית" : ""} ${(
          b.discountItems ?? []
        ).join(" ")} ${b.description.slice(0, 160)}`
          .replace(/\s+/g, " ")
          .trim(),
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
        href: `/community?warn=${encodeURIComponent(w.id)}#${w.id}`,
        keywords: `${w.title} ${w.city} ${w.countryNameHe} ${w.details} אזהרה דיס המלצה בטיחות להזהר`,
        countrySlug: w.countrySlug,
        countryNameHe: w.countryNameHe,
        city: w.city,
      });
    }

    for (const u of HOT_UPDATES_DATA) {
      items.push({
        id: `update-${u.id}`,
        kind: "guide",
        title: u.title,
        subtitle: `מבזק שטח • ${u.countryNameHe} • ${formatHebrewUpdateDate(u.dateLabel)}`,
        badge: u.tag,
        href: u.href,
        keywords: `${u.title} ${u.summary} ${u.countryNameHe} ${u.tag} מבזק עדכון`,
        countryNameHe: u.countryNameHe,
      });
    }

    for (const g of COMMUNITY_GUIDES_DATA) {
      items.push({
        id: `prep-guide-${g.id}`,
        kind: "guide",
        title: g.title,
        subtitle: g.subtitle,
        badge: g.badge,
        href: g.href,
        keywords: `${g.title} ${g.subtitle} ${g.badge} מדריך הכנה`,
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
      title: "קהילה, מבזקי שטח ואזהרות",
      subtitle:
        "ערוץ העדכונים הרשמי, קהילת הפייסבוק, מבזקי שטח ואזהרות ודיס-המלצות",
      badge: "קהילה",
      href: "/community",
      keywords:
        "קהילה קבוצות וואטסאפ פייסבוק מבזקים עדכונים אזהרות דיס-המלצות",
    });

    items.push({
      id: "about-contact",
      kind: "tool",
      title: "אודות מוצ׳ילר וצור קשר",
      subtitle: "הסיפור של מוצ׳ילר מאז 2011, צוות האתר, יצירת קשר ודיווח על עסק",
      badge: "אודות",
      href: "/about",
      keywords: "אודות צור קשר מי אנחנו דיווח עסק מוצילר מייל וואטסאפ",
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
