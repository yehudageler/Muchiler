import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { WhatsAppLanguage } from "@/types/muchiler";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Serializes structured data for inline <script type="application/ld+json"> tags,
 * escaping "<" to prevent premature </script> breakout while remaining valid JSON.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Sanitizes phone numbers (stripping spaces, +, and hidden bidi characters like %E2%81%A9)
 * and builds a pre-filled wa.me link tailored to the business's support language.
 */
export function buildWhatsAppUrl(
  rawPhone: string,
  businessName: string,
  discountBadgeHe: string,
  discountBadgeEn: string,
  lang: WhatsAppLanguage
): string {
  const cleanDigits = rawPhone.replace(/\D/g, "");

  let message = "";
  if (lang === "he") {
    message = `היי ${businessName}, הגעתי דרך מוצ׳ילר (מוצ׳יקארד) ואשמח לבדוק זמינות לגבי ההנחה (${discountBadgeHe})`;
  } else if (lang === "es") {
    message = `Hola ${businessName}, los encontré en Muchiler (MuchiCard) y quería consultar disponibilidad con el descuento (${discountBadgeEn}). ¡Gracias!`;
  } else {
    message = `Hi ${businessName}, I found you on Muchiler (MuchiCard) and wanted to check availability with the member discount (${discountBadgeEn}). Thanks!`;
  }

  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

const HEBREW_NIQQUD_RE = /[\u0591-\u05C7]/g;
const QUOTE_MARKS_RE = /[׳'"״`’‘]/g;
const MULTI_SPACE_RE = /\s+/g;

const HEBREW_MONTHS = [
  "ינואר",
  "פברואר",
  "מרץ",
  "אפריל",
  "מאי",
  "יוני",
  "יולי",
  "אוגוסט",
  "ספטמבר",
  "אוקטובר",
  "נובמבר",
  "דצמבר",
] as const;

/**
 * Strips Hebrew niqqud and geresh/quote variants, lowercases, collapses whitespace, and trims
 * so searches like "צ'ילה" match "צ׳ילה" and "מאצ'ו פיצ'ו" matches "מאצ׳ו פיצ׳ו".
 */
export function normalizeSearchText(input: string): string {
  return input
    .replace(HEBREW_NIQQUD_RE, "")
    .replace(QUOTE_MARKS_RE, "")
    .toLowerCase()
    .replace(MULTI_SPACE_RE, " ")
    .trim();
}

/**
 * Formats DD.MM.YYYY update labels (e.g., "20.12.2026") into Hebrew display format
 * ("20 בדצמבר 2026"), leaving already-formatted labels like "דצמבר 2026" unchanged.
 */
export function formatHebrewUpdateDate(dateLabel: string): string {
  const trimmed = dateLabel.trim();
  const match = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(trimmed);
  if (!match) return dateLabel;
  const day = Number.parseInt(match[1], 10);
  const monthIdx = Number.parseInt(match[2], 10) - 1;
  const monthName = HEBREW_MONTHS[monthIdx];
  return monthName ? `${day} ב${monthName} ${match[3]}` : dateLabel;
}

