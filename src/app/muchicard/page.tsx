import type { Metadata } from "next";
import { Suspense } from "react";
import { getMuchicardBenefits, getSafetyWarnings } from "@/lib/data";
import { MuchicardExplorer } from "@/components/muchicard/MuchicardExplorer";

export const metadata: Metadata = {
  title: "מוצ׳יקארד | אינדקס 800+ הנחות למטיילים בדרום ומרכז אמריקה",
  description:
    "מנוע החיפוש וההטבות של מועדון מוצ׳יקארד: הוסטלים, טרקים, השכרת רכב, קרנבל ואטרקציות עם סינון מענה בעברית ואזהרות בטיחות.",
};

export default async function MuchicardPage() {
  const [benefits, warnings] = await Promise.all([
    getMuchicardBenefits(),
    getSafetyWarnings(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <Suspense
        fallback={
          <div className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            טוען את אינדקס ההטבות של מוצ׳יקארד...
          </div>
        }
      >
        <MuchicardExplorer benefits={benefits} warnings={warnings} />
      </Suspense>
    </div>
  );
}
