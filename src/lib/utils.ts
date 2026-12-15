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
