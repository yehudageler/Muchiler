import { COUNTRIES_DATA } from "@/data/countries";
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
  CurrencyRate,
  HotUpdate,
  MuchicardApplication,
  MuchicardBenefit,
  PartnerTool,
  SafetyWarning,
} from "@/types/muchiler";

/**
 * Unified Data Repository Layer.
 * In this POC phase, these functions return structured real Muchiler data locally.
 * In Production, only this file swaps to Supabase (`@supabase/ssr`) with RLS + ISR,
 * leaving all App Router pages and UI components 100% untouched.
 */

export async function getCountries(): Promise<Country[]> {
  return COUNTRIES_DATA;
}

export async function getCountryBySlug(
  slug: string
): Promise<Country | undefined> {
  return COUNTRIES_DATA.find((c) => c.slug === slug.toLowerCase());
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
