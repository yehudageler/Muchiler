import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { WhatsAppLanguage } from "@/types/muchiler";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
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
    message = `היי ${businessName}, הגעתי דרך מועדון מוצ׳יקארד (Muchiler) ואשמח לממש את ההטבה שלכם (${discountBadgeHe}) ולבדוק זמינות!`;
  } else if (lang === "es") {
    message = `Hola ${businessName}, vengo del club MuchiCard (Muchiler) y me gustaría consultar disponibilidad con el beneficio (${discountBadgeEn}). ¡Gracias!`;
  } else {
    message = `Hi ${businessName}, I arrived via the MuchiCard club (Muchiler) and would love to check availability with the member benefit (${discountBadgeEn}). Thanks!`;
  }

  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}
