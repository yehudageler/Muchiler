import type { Metadata } from "next";
import {
  getMuchicardCountrySummaries,
  getMuchicardFaqItems,
} from "@/lib/data";
import { MuchicardHubClient } from "@/components/muchicard/MuchicardHubClient";
import { serializeJsonLd } from "@/lib/utils";

export const revalidate = 3600;

const PAGE_TITLE = "מוצ׳יקארד - אינדקס 800+ הנחות למטיילים בדרום ומרכז אמריקה";
const PAGE_DESCRIPTION =
  "מנוע החיפוש וההטבות של מועדון מוצ׳יקארד: הוסטלים, טרקים, השכרת רכב, קרנבל ואטרקציות עם סינון מענה בעברית.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/muchicard",
  },
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: "מוצ׳ילר - דרום ומרכז אמריקה",
    url: "/muchicard",
    title: `${PAGE_TITLE} | מוצ׳ילר`,
    description: PAGE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | מוצ׳ילר`,
    description: PAGE_DESCRIPTION,
  },
};

export default async function MuchicardPage() {
  const [countrySummaries, faqItems] = await Promise.all([
    getMuchicardCountrySummaries(),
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

  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(faqJsonLd),
        }}
      />
      <MuchicardHubClient
        countrySummaries={countrySummaries}
        faqItems={faqItems}
      />
    </div>
  );
}
