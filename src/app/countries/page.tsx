import type { Metadata } from "next";
import {
  getAllLatamDestinations,
  getCommunityGuides,
  getCountries,
} from "@/lib/data";
import { GUIDE_IMAGES, HERO_ANDES_IMAGE } from "@/lib/country-images";
import { Bdi } from "@/components/ui/bdi";
import { SectionBand, SectionHeading } from "@/components/ui/section-band";
import { PhotoCard } from "@/components/ui/photo-card";
import { CountriesDirectoryClient } from "@/components/country/CountriesDirectoryClient";

export const revalidate = 3600;

const PAGE_TITLE = "מדריכי מדינות והכנה לדרום ומרכז אמריקה";
const PAGE_DESCRIPTION =
  "כל מדריכי המדינות של מוצ׳ילר למטיילים בדרום ומרכז אמריקה: פרו, ברזיל, ארגנטינה, קולומביה, מקסיקו, ניקרגואה ועוד 21 יעדים ביבשת, לצד מדריכי הכנה כלליים לטיול.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/countries",
  },
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: "מוצ׳ילר - דרום ומרכז אמריקה",
    url: "/countries",
    title: `${PAGE_TITLE} | מוצ׳ילר`,
    description: PAGE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | מוצ׳ילר`,
    description: PAGE_DESCRIPTION,
  },
};

export default async function CountriesIndexPage() {
  const [countries, additionalDestinations, prepGuides] = await Promise.all([
    getCountries(),
    Promise.resolve(getAllLatamDestinations()),
    getCommunityGuides(),
  ]);

  const totalCount = countries.length + additionalDestinations.length;

  return (
    <div className="bg-background">
      <header className="bg-background pt-4 pb-3 sm:pt-8 sm:pb-4">
        <div className="mx-auto max-w-6xl space-y-1 px-4 sm:px-6">
          <h1 className="font-heading text-2xl font-extrabold leading-tight text-heading sm:text-4xl">
            מדריכי מדינות והכנה לטיול
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            <Bdi>{totalCount}</Bdi> יעדים ביבשת ·{" "}
            <strong className="font-semibold text-heading">מדריך פרו</strong>{" "}
            פתוח במלואו
          </p>
        </div>
      </header>

      <CountriesDirectoryClient
        countries={countries}
        additionalDestinations={additionalDestinations}
      />

      <SectionBand
        id="prep-guides"
        surface="white"
        ariaLabelledBy="prep-guides-heading"
        className="scroll-mt-32 md:scroll-mt-36"
      >
        <div className="space-y-6">
          <SectionHeading
            id="prep-guides-heading"
            title="מדריכי הכנה כלליים לתרמילאים"
            subtitle="ציוד, תקציב וכספומטים, בטיחות בטרקים וקרנבל - כל מה שצריך לדעת לפני הטיסה ובדרך."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-6 lg:grid-cols-4 lg:gap-6">
            {prepGuides.map((guide) => {
              const guideImage = GUIDE_IMAGES[guide.id] ?? HERO_ANDES_IMAGE;
              return (
                <PhotoCard
                  key={guide.id}
                  href={guide.href}
                  image={guideImage}
                  title={guide.title}
                  subtitle={guide.subtitle}
                  mobileHorizontal
                />
              );
            })}
          </div>
        </div>
      </SectionBand>
    </div>
  );
}
