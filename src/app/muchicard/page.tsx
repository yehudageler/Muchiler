import type { Metadata } from "next";
import { getMuchicardBenefits } from "@/lib/data";
import { MUCHICARD_FAQ_JSON_LD } from "@/data/muchicard";
import { MuchicardHubClient } from "@/components/muchicard/MuchicardHubClient";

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

  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(MUCHICARD_FAQ_JSON_LD).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />
      <MuchicardHubClient benefits={benefits} />
    </div>
  );
}
