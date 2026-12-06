import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getMuchicardBenefits } from "@/lib/data";
import { MUCHICARD_FAQ_JSON_LD } from "@/data/muchicard";
import { SITE_URL } from "@/lib/site";
import { MuchicardExplorer } from "@/components/muchicard/MuchicardExplorer";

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
    title: `מוצ׳יקארד ${meta.nameHe} — הנחות להוסטלים, טרקים ואטרקציות`,
    description: `אינדקס ההטבות של מוצ׳יקארד ב${meta.nameHe}: ${meta.benefitCount} הטבות נבחרות ב-${meta.cityCount} ערים (${citySample}) מתוך 800+ הנחות במועדון — הוסטלים, טרקים ואטרקציות עם סינון מענה בעברית.`,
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
    <div className="mx-auto max-w-6xl space-y-3 px-4 py-4 sm:px-6 sm:py-8">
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

      {/* Visible RTL Breadcrumbs */}
      <nav
        aria-label="פירורי לחם"
        className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
      >
        <Link href="/" className="hover:text-foreground transition">
          ראשי
        </Link>
        <ChevronRight
          className="h-3.5 w-3.5 shrink-0 rtl:rotate-180"
          aria-hidden="true"
        />
        <Link href="/muchicard" className="hover:text-foreground transition">
          מוצ׳יקארד
        </Link>
        <ChevronRight
          className="h-3.5 w-3.5 shrink-0 rtl:rotate-180"
          aria-hidden="true"
        />
        <span className="font-bold text-foreground" aria-current="page">
          {meta.nameHe}
        </span>
      </nav>

      <MuchicardExplorer
        benefits={benefits}
        initialCountry={meta.slug}
        routeMode="path"
        countryGuideHref={`/countries/${meta.slug}`}
      />
    </div>
  );
}
