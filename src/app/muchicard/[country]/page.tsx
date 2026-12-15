import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getMuchicardBenefitsByCountry,
  getMuchicardCountrySummaries,
  getMuchicardFaqItems,
} from "@/lib/data";
import { getCountryImage } from "@/lib/country-images";
import { SITE_URL } from "@/lib/site";
import { serializeJsonLd } from "@/lib/utils";
import { MuchicardCountryClient } from "@/components/muchicard/MuchicardCountryClient";

export const revalidate = 3600;

interface MuchicardCountryPageProps {
  params: Promise<{ country: string }>;
}

async function getCountryMeta(countrySlug: string) {
  const normalized = countrySlug.toLowerCase();
  const matching = await getMuchicardBenefitsByCountry(normalized);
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
  const summaries = await getMuchicardCountrySummaries();
  return summaries
    .filter((c) => c.count > 0)
    .map((c) => ({ country: c.slug }));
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
  const pageTitle = `מוצ׳יקארד ${meta.nameHe} - הנחות להוסטלים, טרקים ואטרקציות`;
  const description = `אינדקס ההטבות של מוצ׳יקארד ב${meta.nameHe}: ${meta.benefitCount} הטבות נבחרות ב-${meta.cityCount} ערים (${citySample}) מתוך 800+ הנחות במועדון - הוסטלים, טרקים ואטרקציות עם סינון מענה בעברית.`;
  const ogImage = getCountryImage(meta.slug, meta.nameHe);

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical: `/muchicard/${meta.slug}`,
    },
    openGraph: {
      type: "website",
      locale: "he_IL",
      siteName: "מוצ׳ילר - דרום ומרכז אמריקה",
      url: `/muchicard/${meta.slug}`,
      title: `${pageTitle} | מוצ׳ילר`,
      description,
      images: [
        {
          url: ogImage.src.src,
          width: ogImage.src.width,
          height: ogImage.src.height,
          alt: ogImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | מוצ׳ילר`,
      description,
      images: [ogImage.src.src],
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

  const [countryBenefits, faqItems] = await Promise.all([
    getMuchicardBenefitsByCountry(meta.slug),
    getMuchicardFaqItems(),
  ]);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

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
          __html: serializeJsonLd(breadcrumbLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(faqJsonLd),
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
