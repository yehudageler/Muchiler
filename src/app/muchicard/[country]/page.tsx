import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMuchicardBenefits } from "@/lib/data";
import { MUCHICARD_FAQ_JSON_LD } from "@/data/muchicard";
import { SITE_URL } from "@/lib/site";
import { MuchicardCountryClient } from "@/components/muchicard/MuchicardCountryClient";

export const revalidate = 3600;

interface MuchicardCountryPageProps {
  params: Promise<{ country: string }>;
}

async function getCountryMeta(countrySlug: string) {
  const benefits = await getMuchicardBenefits();
  const normalized = countrySlug.toLowerCase();
  const matching = benefits.filter((b) => b.countrySlug === normalized);
  if (matching.length === 0) return null;

  const cities = Array.from(new Set(matching.map((b) => b.city)));
  return {
    slug: normalized,
    nameHe: matching[0].countryNameHe,
    benefitCount: matching.length,
    cityCount: cities.length,
    cities,
  };
}

export async function generateStaticParams() {
  const benefits = await getMuchicardBenefits();
  const slugs = Array.from(new Set(benefits.map((b) => b.countrySlug)));
  return slugs.map((country) => ({ country }));
}

export async function generateMetadata({
  params,
}: MuchicardCountryPageProps): Promise<Metadata> {
  const { country } = await params;
  const meta = await getCountryMeta(country);

  if (!meta) {
    return {
      title: "היעד לא נמצא | מוצ׳יקארד",
    };
  }

  const citySample = meta.cities.slice(0, 3).join(", ");

  return {
    title: `מוצ׳יקארד ${meta.nameHe} - הנחות להוסטלים, טרקים ואטרקציות`,
    description: `אינדקס ההטבות של מוצ׳יקארד ב${meta.nameHe}: ${meta.benefitCount} הטבות נבחרות ב-${meta.cityCount} ערים (${citySample}) מתוך 800+ הנחות במועדון - הוסטלים, טרקים ואטרקציות עם סינון מענה בעברית.`,
    alternates: {
      canonical: `/muchicard/${meta.slug}`,
    },
  };
}

export default async function MuchicardCountryPage({
  params,
}: MuchicardCountryPageProps) {
  const { country } = await params;
  const meta = await getCountryMeta(country);

  if (!meta) {
    notFound();
  }

  const benefits = await getMuchicardBenefits();
  const countryBenefits = benefits.filter((b) => b.countrySlug === meta.slug);

  const siteUrl = SITE_URL;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ראשי", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "מוצ׳יקארד",
        item: `${siteUrl}/muchicard`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: meta.nameHe,
        item: `${siteUrl}/muchicard/${meta.slug}`,
      },
    ],
  };

  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(MUCHICARD_FAQ_JSON_LD).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <MuchicardCountryClient
        countrySlug={meta.slug}
        countryNameHe={meta.nameHe}
        benefits={countryBenefits}
        countryGuideHref={`/countries/${meta.slug}`}
      />
    </div>
  );
}
