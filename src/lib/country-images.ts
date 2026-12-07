import type { StaticImageData } from "next/image";
import heroAndes from "../../public/images/hero-andes.webp";
import countryPeru from "../../public/images/country-peru.webp";
import countryBrazil from "../../public/images/country-brazil.webp";
import countryArgentina from "../../public/images/country-argentina.webp";
import countryColombia from "../../public/images/country-colombia.webp";
import countryMexico from "../../public/images/country-mexico.webp";
import countryNicaragua from "../../public/images/country-nicaragua.webp";

export interface CountryImageAsset {
  src: StaticImageData;
  alt: string;
}

export const HERO_ANDES_IMAGE: CountryImageAsset = {
  src: heroAndes,
  alt: "נוף הרי האנדים בדרום אמריקה",
};

export const COUNTRY_IMAGES: Record<string, CountryImageAsset> = {
  peru: {
    src: countryPeru,
    alt: "נוף הרי האנדים ומאצ׳ו פיצ׳ו בפרו",
  },
  brazil: {
    src: countryBrazil,
    alt: "קו החוף והנוף הטרופי של ריו דה ז׳ניירו בברזיל",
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
