import type { Metadata } from "next";
import { getAllLatamDestinations, getCountries } from "@/lib/data";
import { Bdi } from "@/components/motion/MotionPrimitives";
import { CountriesDirectoryClient } from "@/components/country/CountriesDirectoryClient";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "מדריכי מדינות לדרום ומרכז אמריקה",
  description:
    "כל מדריכי המדינות של מוצ׳ילר למטיילים בדרום ומרכז אמריקה: פרו, ברזיל, ארגנטינה, קולומביה, מקסיקו, ניקרגואה ועוד 21 יעדים ביבשת.",
  alternates: {
    canonical: "/countries",
  },
};

export default async function CountriesIndexPage() {
  const [countries, additionalDestinations] = await Promise.all([
    getCountries(),
    Promise.resolve(getAllLatamDestinations()),
  ]);

  const totalCount = countries.length + additionalDestinations.length;

  return (
    <div className="bg-background">
      <header className="bg-background pt-4 pb-3 sm:pt-8 sm:pb-4">
        <div className="mx-auto max-w-6xl space-y-1 px-4 sm:px-6">
          <h1 className="font-heading text-2xl font-extrabold leading-tight text-heading sm:text-4xl">
            מדריכי מדינות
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
    </div>
  );
}
