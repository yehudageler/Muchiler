import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getMuchicardBenefits, getSafetyWarnings } from "@/lib/data";
import { MuchicardExplorer } from "@/components/muchicard/MuchicardExplorer";

export const revalidate = 3600;

interface MuchicardCountryPageProps {
  params: Promise<{ country: string }>;
}

const COUNTRY_HERO_IMAGES: Record<string, string> = {
  peru: "/images/country-peru.webp",
  colombia: "/images/country-colombia.webp",
  argentina: "/images/country-argentina.webp",
  brazil: "/images/country-brazil.webp",
  mexico: "/images/country-mexico.webp",
  nicaragua: "/images/country-nicaragua.webp",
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

  const [benefits, warnings] = await Promise.all([
    getMuchicardBenefits(),
    getSafetyWarnings(),
  ]);

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://muchiler-poc.vercel.app";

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

  const heroImageSrc =
    COUNTRY_HERO_IMAGES[meta.slug] ?? "/images/hero-andes.webp";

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
          __html: JSON.stringify(FAQ_JSON_LD).replace(/</g, "\\u003c"),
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

      <Suspense
        fallback={
          <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            טוען את אינדקס ההטבות של מוצ׳יקארד ב{meta.nameHe}...
          </div>
        }
      >
        <MuchicardExplorer
          benefits={benefits}
          warnings={warnings}
          initialCountry={meta.slug}
          routeMode="path"
          heroImageSrc={heroImageSrc}
          countryGuideHref={`/countries/${meta.slug}`}
        />
      </Suspense>
    </div>
  );
}
