import type { StaticImageData } from "next/image";
import heroAndes from "../../public/images/hero-andes.webp";
import countryPeru from "../../public/images/country-peru.webp";
import countryBrazil from "../../public/images/country-brazil.webp";
import countryArgentina from "../../public/images/country-argentina.webp";
import countryColombia from "../../public/images/country-colombia.webp";
import countryMexico from "../../public/images/country-mexico.webp";
import countryNicaragua from "../../public/images/country-nicaragua.webp";
import guidePreTrip from "../../public/images/guide-pre-trip.webp";
import guideCarnival from "../../public/images/guide-carnival.webp";
import guideMoneyBudget from "../../public/images/guide-money-budget.webp";
import guideGearSafety from "../../public/images/guide-gear-safety.webp";
import peruCusco from "../../public/images/peru-cusco.webp";
import peruHuaraz from "../../public/images/peru-huaraz.webp";
import peruLima from "../../public/images/peru-lima.webp";
import peruHuacachina from "../../public/images/peru-huacachina.webp";

export interface CountryImageAsset {
  src: StaticImageData;
  alt: string;
}

export const HERO_ANDES_IMAGE: CountryImageAsset = {
  src: heroAndes,
  alt: "נוף הרי האנדים בדרום אמריקה",
};

export const MUCHICARD_TRAVELER_IMAGE: CountryImageAsset = {
  src: guideGearSafety,
  alt: "תרמילאי עם תיק גב בשביל הרים שטוף שמש מול פסגות האנדים",
};

export const COUNTRY_IMAGES: Record<string, CountryImageAsset> = {
  peru: {
    src: countryPeru,
    alt: "נוף הרי האנדים ומאצ׳ו פיצ׳ו בפרו",
  },
  brazil: {
    src: countryBrazil,
    alt: "קו החוף והנוף הטרופי של ריו דה ז׳נרו בברזיל",
  },
  argentina: {
    src: countryArgentina,
    alt: "פסגות פטגוניה והקרחונים בארגנטינה",
  },
  colombia: {
    src: countryColombia,
    alt: "נופי ההרים והרחובות הצבעוניים בקולומביה",
  },
  mexico: {
    src: countryMexico,
    alt: "חופי הטורקיז והאתרים העתיקים במקסיקו",
  },
  nicaragua: {
    src: countryNicaragua,
    alt: "הרי געש ונופי טבע בניקרגואה",
  },
};

export const GUIDE_IMAGES: Record<string, CountryImageAsset> = {
  "pre-trip": {
    src: guidePreTrip,
    alt: "מפת עולם, מצפן, דרכון וכובע קש לתכנון הטיול לפני הטיסה",
  },
  "carnival-2027": {
    src: guideCarnival,
    alt: "קהל חוגגים צבעוני ברחובות במהלך הקרנבל בברזיל",
  },
  "money-budget": {
    src: guideMoneyBudget,
    alt: "ארנק עם כרטיסי אשראי ושטרות דולרים לצד דרכון לניהול תקציב בטיול",
  },
  "gear-safety": {
    src: guideGearSafety,
    alt: "תרמילאי עם תיק גב מטפס בשביל הרים מול פסגות מושלגות",
  },
};

export function getCountryImage(
  slug: string,
  fallbackNameHe?: string
): CountryImageAsset {
  return (
    COUNTRY_IMAGES[slug] ?? {
      src: heroAndes,
      alt: fallbackNameHe ? `נופי ${fallbackNameHe}` : HERO_ANDES_IMAGE.alt,
    }
  );
}

export function getCountryImageOrNull(slug: string): CountryImageAsset | null {
  return COUNTRY_IMAGES[slug] ?? null;
}

export const SUB_GUIDE_IMAGES: Record<string, CountryImageAsset> = {
  "peru-cusco": {
    src: peruCusco,
    alt: "רחוב אבן עתיק בקוסקו והרי האנדים ברקע",
  },
  "peru-huaraz": {
    src: peruHuaraz,
    alt: "לגונה טורקיז ופסגות מושלגות בהרי האנדים בהווארז",
  },
  "peru-lima": {
    src: peruLima,
    alt: "צוקי מירהפלורס והטיילת מעל האוקיינוס בלימה",
  },
  "peru-huacachina": {
    src: peruHuacachina,
    alt: "נווה המדבר וואקאצ׳ינה מוקף דיונות חול בפרו",
  },
};

export function getSubGuideImage(key?: string): CountryImageAsset | null {
  return key ? (SUB_GUIDE_IMAGES[key] ?? null) : null;
}
