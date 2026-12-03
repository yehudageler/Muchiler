import type { Metadata } from "next";
import { getAllLatamDestinations, getCountries } from "@/lib/data";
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

  return (
    <CountriesDirectoryClient
      countries={countries}
      additionalDestinations={additionalDestinations}
    />
  );
}
