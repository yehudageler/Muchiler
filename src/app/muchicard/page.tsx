import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getMuchicardBenefits } from "@/lib/data";
import { MUCHICARD_FAQ_JSON_LD } from "@/data/muchicard";
import { SITE_URL } from "@/lib/site";
import { MuchicardExplorer } from "@/components/muchicard/MuchicardExplorer";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "מוצ׳יקארד | אינדקס 800+ הנחות למטיילים בדרום ומרכז אמריקה",
  description:
    "מנוע החיפוש וההטבות של מועדון מוצ׳יקארד: הוסטלים, טרקים, השכרת רכב, קרנבל ואטרקציות עם סינון מענה בעברית.",
  alternates: {
    canonical: "/muchicard",
  },
};

export default async function MuchicardPage() {
  const benefits = await getMuchicardBenefits();

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ראשי", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "מוצ׳יקארד",
        item: `${SITE_URL}/muchicard`,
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
        <span className="font-bold text-foreground" aria-current="page">
          מוצ׳יקארד
        </span>
      </nav>

      <MuchicardExplorer benefits={benefits} />
    </div>
  );
}
