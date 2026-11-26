import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  Coins,
  CreditCard,
  FileCheck2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import {
  getAllLatamDestinations,
  getCountries,
  getCountryBySlug,
  getUnseededCountryMeta,
} from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PeruGuideInteractive } from "@/components/country/PeruGuideInteractive";
import { HERO_PALETTE_CLASSES } from "@/components/home/DestinationCoverSvg";

interface CountryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const [countries, additional] = await Promise.all([
    getCountries(),
    Promise.resolve(getAllLatamDestinations()),
  ]);
  return [
    ...countries.map((c) => ({ slug: c.slug })),
    ...additional.map((a) => ({ slug: a.slug })),
  ];
}

export async function generateMetadata({
  params,
}: CountryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const country = await getCountryBySlug(slug);
  const unseeded = !country ? getUnseededCountryMeta(slug) : null;

  if (!country && !unseeded) {
    return {
      title: "היעד לא נמצא",
    };
  }

  const nameHe = country?.nameHe ?? unseeded!.nameHe;
  const description =
    country?.tagline ??
    `מדריך מוצ׳ילר ל${nameHe}: מסלולים, מזג אוויר, הוסטלים מומלצים, קהילות וואטסאפ והנחות מוצ׳יקארד.`;

  return {
    title: `${nameHe} — מפה, מסלולים, מזג אוויר, ערים והמלצות לינה`,
    description,
    alternates: {
      canonical: `/countries/${slug}`,
    },
  };
}

export default async function CountryPage({ params }: CountryPageProps) {
  const { slug } = await params;
  const country = await getCountryBySlug(slug);
  const unseeded = !country ? getUnseededCountryMeta(slug) : null;

  // Real SEO hygiene: throw genuine 404 on unknown junk slugs instead of Soft 404
  if (!country && !unseeded) {
    notFound();
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://muchiler-poc.vercel.app";

  // Tailored preview for valid unseeded LATAM destinations (e.g. Bolivia, Chile, Ecuador)
  if (!country && unseeded) {
    const heroClass = HERO_PALETTE_CLASSES[unseeded.heroPalette];
    const breadcrumbLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ראשי", item: siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "מדינות ומדריכים",
          item: `${siteUrl}/countries`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: unseeded.nameHe,
          item: `${siteUrl}/countries/${unseeded.slug}`,
        },
      ],
    };

    return (
      <div className="space-y-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
        />

        <section
          className={`bg-linear-to-bl ${heroClass} px-4 py-7 text-white sm:px-6 sm:py-10`}
        >
          <div className="mx-auto max-w-5xl space-y-4">
            <nav
              aria-label="פירורי לחם"
              className="flex items-center gap-1.5 text-xs text-white/80"
            >
              <Link href="/" className="hover:text-white">
                ראשי
              </Link>
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <Link href="/countries" className="hover:text-white">
                מדינות
              </Link>
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-bold text-white">{unseeded.nameHe}</span>
            </nav>

            <div className="flex items-center gap-3">
              <span className="text-4xl sm:text-5xl" aria-hidden="true">
                {unseeded.flag}
              </span>
              <div>
                <h1 className="text-2xl font-extrabold sm:text-4xl">
                  מדריך {unseeded.nameHe} ({unseeded.nameEn})
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-white/90">
                  {unseeded.regionLabel} • תבנית מדריך המדינה מוכנה לייבוא אוטומטי מ-Joomla
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Card className="p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>תצוגת יעד מקדימה</span>
              </Badge>
              <Badge variant="secondary">
                <span>נתיב היסטורי ממופה:</span>
                <code dir="ltr" className="font-mono text-[11px]">
                  {unseeded.legacyUrl}
                </code>
              </Badge>
            </div>

            <h2 className="text-xl font-extrabold text-foreground">
              תבנית המובייל של {unseeded.nameHe} מוכנה לקליטת התכנים מהאתר הקיים
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              הכתובת ההיסטורית של {unseeded.nameHe} הופנתה לכאן אוטומטית בהפניית{" "}
              <code dir="ltr">301</code>. בשלב ההסבה המלא, סקריפט ההמרה מזרים את כל
              פרקי מדריך {unseeded.nameHe} ישירות לתוך התבנית המודרנית שכבר בנויה
              ופעילה בדמו עבור פרו.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/countries/peru"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-extrabold text-primary-foreground hover:bg-primary-hover transition"
              >
                <span>🇵🇪 לצפייה במדריך המלא של פרו</span>
                <ArrowRight
                  className="h-4 w-4 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/muchicard"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-bold text-foreground hover:bg-muted transition"
              >
                לאינדקס הטבות מוצ׳יקארד
              </Link>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // Full seeded country (Peru or Brazil/Argentina/Colombia/Mexico/Nicaragua)
  const c = country!;
  const heroClass = HERO_PALETTE_CLASSES[c.heroPalette];

  const jsonLdGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ראשי", item: siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "מדינות ומדריכים",
          item: `${siteUrl}/countries`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: c.nameHe,
          item: `${siteUrl}/countries/${c.slug}`,
        },
      ],
    },
    {
      "@type": "TouristDestination",
      name: `${c.nameHe} (${c.nameEn})`,
      description: c.tagline,
      url: `${siteUrl}/countries/${c.slug}`,
    },
  ];

  if (c.slug === "peru") {
    jsonLdGraph.push({
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "מתי העונה הכי טובה לטוס ולעשות טרקים בפרו?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "חודשי יוני–ספטמבר (החורף בהרים) הם העונה היבשה והמומלצת ביותר לטרקים בהווארז ובקוסקו.",
          },
        },
        {
          "@type": "Question",
          name: "האם יש כספומטים ללא עמלה מקומית בפרו?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "כן, כספומטי Banco de la Nación (MultiRed) ו-BanBif פטורים מעמלת משיכה מקומית.",
          },
        },
        {
          "@type": "Question",
          name: "האם חייבים כרטיס יציאה מפרו?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "כן, חברות התעופה דורשות הצגת כרטיס יציאה בתוקף בצ׳ק-אין לטיסה לפרו. חברי מוצ׳יקארד מקבלים כרטיס יציאה חינם ב-FlyOut.",
          },
        },
      ],
    });
  }

  return (
    <div className="space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": jsonLdGraph,
          }),
        }}
      />

      {/* Country Hero Banner */}
      <section
        className={`bg-linear-to-bl ${heroClass} px-4 py-7 text-white sm:px-6 sm:py-10`}
      >
        <div className="mx-auto max-w-5xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <nav
              aria-label="פירורי לחם"
              className="flex items-center gap-1.5 text-xs text-white/80"
            >
              <Link href="/" className="hover:text-white">
                ראשי
              </Link>
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <Link href="/countries" className="hover:text-white">
                מדינות
              </Link>
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-bold text-white">{c.nameHe}</span>
            </nav>

            <Link
              href={`/muchicard?country=${c.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold text-slate-950 hover:bg-amber-300 transition"
            >
              <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{c.benefitsCount}+ הנחות מוצ׳יקארד ב{c.nameHe}</span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-4xl sm:text-5xl" aria-hidden="true">
              {c.flag}
            </span>
            <div>
              <h1 className="text-2xl font-extrabold sm:text-4xl text-balance">
                המדריך המלא ל{c.nameHe}
              </h1>
              <p className="mt-1 max-w-3xl text-xs sm:text-sm text-white/90 leading-relaxed">
                {c.tagline}
              </p>
            </div>
          </div>

          {/* Quick Facts Pills */}
          <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/10 p-3 backdrop-blur">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-200">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>עונה מומלצת</span>
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                {c.bestSeason}
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 p-3 backdrop-blur">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-200">
                <Coins className="h-3.5 w-3.5" aria-hidden="true" />
                <span>מטבע וכספומטים</span>
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                {c.currencyName} ({c.currencyCode})
                {c.zeroFeeAtms && ` • ללא עמלה: ${c.zeroFeeAtms.join(", ")}`}
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 p-3 backdrop-blur">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-200">
                <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>אשרות וכניסה</span>
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                {c.visaSummary}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={c.whatsappGroupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-whatsapp px-4 text-xs font-extrabold text-white hover:bg-whatsapp-hover transition"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>הצטרפות לקבוצות הוואטסאפ של {c.nameHe}</span>
            </a>
            <Link
              href={`/muchicard?country=${c.slug}`}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 text-xs font-bold text-white hover:bg-white/20 transition"
            >
              <span>הוסטלים ואטרקציות מומלצים ב{c.nameHe}</span>
              <ArrowRight
                className="h-3.5 w-3.5 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-6">
        {/* Brazil Carnival 2027 Spotlight */}
        {c.slug === "brazil" && (
          <Card
            id="carnival"
            className="scroll-mt-28 border-[var(--accent-soft-border)] bg-accent-soft/60 p-5 sm:p-6 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="default">🔥 העונה החמה: פברואר 2027</Badge>
              <span className="text-xs font-bold text-accent-soft-foreground">
                10 מדריכי קרנבל ייעודיים במוצ׳ילר
              </span>
            </div>
            <h2 className="text-lg font-extrabold text-foreground sm:text-xl">
              🎭 ספיישל קרנבל 2027 בברזיל — ריו, סלבדור, פלוריאנופוליס ומורו
            </h2>
            <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
              ההכנות לקרנבל 2027 כבר בעיצומן: החדרים בפוסאדות הישראליות
              וכרטיסי הסמבודרום למצעד המנצחות בריו נחטפים חודשים מראש. חברי
              מוצ׳יקארד נהנים מ-60 ₪ הנחה לכרטיסי הקרנבל והנחות לינה מובילות.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href="/muchicard?country=brazil&category=carnival"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-xs font-extrabold text-accent-foreground hover:bg-accent-hover transition"
              >
                <span>להטבות וכרטיסי קרנבל 2027 במוצ׳יקארד</span>
                <ArrowRight
                  className="h-3.5 w-3.5 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/muchicard?country=brazil&category=hostels"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 text-xs font-bold text-foreground hover:bg-muted transition"
              >
                <span>הוסטלים ופוסאדות מומלצות בברזיל</span>
              </Link>
            </div>
          </Card>
        )}

        {c.isFullGuideReady ? (
          <PeruGuideInteractive chapters={c.chapters} />
        ) : (
          <Card className="p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>תצוגה מקדימה ליעד</span>
              </Badge>
              <Badge variant="secondary">
                <span>נתיב היסטורי ממופה:</span>
                <code dir="ltr" className="font-mono text-[11px]">
                  {c.legacyUrl}
                </code>
              </Badge>
            </div>

            <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
              תבנית המדינה מוכנה — כך ייטען אוטומטית המדריך המלא של {c.nameHe}
            </h2>

            <p className="text-sm text-muted-foreground leading-relaxed">
              כל מדריכי המדינות בנויים על תבנית אחת אחידה ומהירה למובייל: בגרסה
              המלאה כל מאמרי {c.nameHe} מיובאים ישירות לתוך התבנית שכבר פעילה בדמו
              בעמוד פרו (עם סרגל העוגנים הצף והאקורדיונים המתקפלים).
            </p>

            <div className="rounded-2xl bg-muted/60 p-4 space-y-2">
              <div className="text-xs font-extrabold text-foreground">
                מוקדי העניין המרכזיים במדריך {c.nameHe}:
              </div>
              <div className="flex flex-wrap gap-2">
                {c.highlights.map((item) => (
                  <Badge key={item} variant="outline" className="bg-card py-1">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/countries/peru"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-extrabold text-primary-foreground hover:bg-primary-hover transition"
              >
                <span>🇵🇪 צפה בהדגמה המלאה של מדריך פרו</span>
                <ArrowRight
                  className="h-4 w-4 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href={`/muchicard?country=${c.slug}`}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-extrabold text-accent-foreground hover:bg-accent-hover transition"
              >
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                <span>צפה בהטבות האמיתיות של {c.nameHe} במוצ׳יקארד!</span>
              </Link>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
