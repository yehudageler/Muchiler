import type { Metadata } from "next";
import { Suspense } from "react";
import { getMuchicardBenefits, getSafetyWarnings } from "@/lib/data";
import { MuchicardExplorer } from "@/components/muchicard/MuchicardExplorer";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "מוצ׳יקארד | אינדקס 800+ הנחות למטיילים בדרום ומרכז אמריקה",
  description:
    "מנוע החיפוש וההטבות של מועדון מוצ׳יקארד: הוסטלים, טרקים, השכרת רכב, קרנבל ואטרקציות עם סינון מענה בעברית ואזהרות בטיחות.",
  alternates: {
    canonical: "/muchicard",
  },
};

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "האם מוצ׳ילר גובה עמלה מבעלי העסקים ברשימת ההטבות?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "לא. מוצ׳ילר גובה 0% עמלה מהעסקים במועדון — כל עסק נבחר אך ורק על פי המלצות אמיתיות של מטיילים והתחייבות להטבה הוגנת לחברי המועדון.",
      },
    },
    {
      "@type": "Question",
      name: "האם ההנחה תקפה בהזמנה דרך Booking, Airbnb, Hostelworld או בחגים וקרנבל?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "לא. הנחות מוצ׳יקארד תקפות אך ורק בהזמנה ישירה מול בית העסק (בוואטסאפ או בקבלה בהצגת הכרטיס) ואינן תקפות דרך פלטפורמות תיווך כמו Booking, Hostelworld, Airbnb או Entrada. בנוסף, בתקופות שיא כגון סילבסטר, קרנבל וחגים מקומיים ייתכנו החרגות — מומלץ לוודא מראש בוואטסאפ.",
      },
    },
    {
      "@type": "Question",
      name: "איך משתמשים בכרטיס מוצ׳יקארד ללא קליטה סלולרית בהרים?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "מיד עם הנפקת הכרטיס הדיגיטלי באשף ההצטרפות ניתן להוריד אותו כקובץ PNG ברזולוציה מלאה לגלריית התמונות בטלפון ולהציג בקבלה גם ללא אינטרנט.",
      },
    },
    {
      "@type": "Question",
      name: "האם כרטיסי היציאה של FlyOut כלולים בחברות במוצ׳יקארד?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "כן. כל חבר מועדון מוצ׳יקארד בתוקף זכאי להפקת כרטיסי יציאה חוקיים לצ׳ק-אין בטיסות ומעברי גבול דרך FlyOut בחינם.",
      },
    },
    {
      "@type": "Question",
      name: "איך מאריכים את תוקף הכרטיס לשנה נוספת?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "הכרטיס תקף ל-12 חודשים מיום ההנפקה. ניתן להאריך את התוקף ישירות אונליין באותה עלות שנתית של 149 ₪.",
      },
    },
  ],
};

export default async function MuchicardPage() {
  const [benefits, warnings] = await Promise.all([
    getMuchicardBenefits(),
    getSafetyWarnings(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <Suspense
        fallback={
          <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            טוען את אינדקס ההטבות של מוצ׳יקארד...
          </div>
        }
      >
        <MuchicardExplorer benefits={benefits} warnings={warnings} />
      </Suspense>
    </div>
  );
}
