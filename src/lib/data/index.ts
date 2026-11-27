import { ALL_LATAM_DESTINATIONS, COUNTRIES_DATA } from "@/data/countries";
import {
  DEMO_ADMIN_APPLICATIONS,
  MUCHICARD_BENEFITS_DATA,
  SAFETY_WARNINGS_DATA,
} from "@/data/muchicard";
import {
  CURRENCY_RATES_DATA,
  HOT_UPDATES_DATA,
  PARTNER_TOOLS_DATA,
} from "@/data/partners-and-updates";
import type {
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
 * In this POC phase, these functions return structured real Muchiler data locally.
 * In Production, only this file swaps to Supabase (`@supabase/ssr`) with RLS + ISR,
 * leaving all App Router pages and UI components 100% untouched.
 */

export async function getCountries(): Promise<CountrySummary[]> {
  return COUNTRIES_DATA.map((c) => ({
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
  }));
}

export async function getCountryBySlug(slug: string): Promise<Country | null> {
  return COUNTRIES_DATA.find((c) => c.slug === slug.toLowerCase()) ?? null;
}

export function getUnseededCountryMeta(
  slug: string
): UnseededCountryMeta | null {
  return ALL_LATAM_DESTINATIONS[slug.toLowerCase()] ?? null;
}

export function getAllLatamDestinations(): UnseededCountryMeta[] {
  return Object.values(ALL_LATAM_DESTINATIONS);
}

export async function getMuchicardBenefits(): Promise<MuchicardBenefit[]> {
  return MUCHICARD_BENEFITS_DATA;
}

export async function getSafetyWarnings(
  countrySlug?: string
): Promise<SafetyWarning[]> {
  if (!countrySlug || countrySlug === "all") {
    return SAFETY_WARNINGS_DATA;
  }
  return SAFETY_WARNINGS_DATA.filter((w) => w.countrySlug === countrySlug);
}

export async function getPartnerTools(): Promise<PartnerTool[]> {
  return PARTNER_TOOLS_DATA;
}

export async function getHotUpdates(): Promise<HotUpdate[]> {
  return HOT_UPDATES_DATA;
}

export async function getCurrencyRates(): Promise<CurrencyRate[]> {
  return CURRENCY_RATES_DATA;
}

export async function getDemoAdminApplications(): Promise<
  MuchicardApplication[]
> {
  return DEMO_ADMIN_APPLICATIONS;
}

export async function getQuickSearchIndex(): Promise<QuickSearchItem[]> {
  const items: QuickSearchItem[] = [];

  for (const country of COUNTRIES_DATA) {
    items.push({
      id: `country-${country.slug}`,
      kind: "country",
      title: `מדריך ${country.nameHe}`,
      subtitle: country.isFullGuideReady
        ? "מדריך מלא חי • 6 פרקים"
        : `${country.benefitsCount}+ הטבות • ${country.regionLabel}`,
      badge: country.isFullGuideReady ? "מדריך מלא" : "יעד מרכזי",
      href: `/countries/${country.slug}`,
      keywords: `${country.nameHe} ${country.nameEn} ${country.highlights.join(" ")}`,
    });

    for (const chapter of country.chapters) {
      items.push({
        id: `guide-${country.slug}-${chapter.id}`,
        kind: "guide",
        title: chapter.title,
        subtitle: `מדריך ${country.nameHe} • ${chapter.shortLabel}`,
        href: `/countries/${country.slug}#${chapter.id}`,
        keywords: `${chapter.title} ${chapter.shortLabel} ${chapter.intro} ${chapter.subSections
          .map((s) => `${s.originalHeading} ${s.summary}`)
          .join(" ")}`,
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
      keywords: `${b.nameHe} ${b.nameEn} ${b.city} ${b.countryNameHe} ${b.description} ${
        b.isKosherFriendly ? "כשר חבד שבת" : ""
      }`,
    });
  }

  for (const t of PARTNER_TOOLS_DATA) {
    items.push({
      id: `tool-${t.id}`,
      kind: "tool",
      title: t.name,
      subtitle: t.tagline,
      badge: t.badge,
      href: t.href.startsWith("http") ? `/tools#${t.id}` : t.href,
      keywords: `${t.name} ${t.shortTitle} ${t.tagline} ${t.couponCode ?? ""}`,
    });
  }

  return items;
}
