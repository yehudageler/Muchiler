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
  getMuchicardBenefits,
  getUnseededCountryMeta,
} from "@/lib/data";
import { PeruGuideInteractive } from "@/components/country/PeruGuideInteractive";

interface CountryPageProps {
  params: Promise<{ slug: string }>;
}

const COUNTRY_PHOTO_MAP: Record<string, string> = {
  peru: "/images/country-peru.jpg",
  brazil: "/images/country-brazil.jpg",
  argentina: "/images/country-argentina.jpg",
  colombia: "/images/country-colombia.jpg",
  mexico: "/images/country-mexico.jpg",
  nicaragua: "/images/country-nicaragua.jpg",
};

function getCountryPhoto(slug: string): string {
  return COUNTRY_PHOTO_MAP[slug] ?? "/images/hero-andes.jpg";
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
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-5 sm:px-6 sm:py-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
        />

        <nav
          aria-label="פירורי לחם"
          className="flex items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Link href="/" className="hover:text-foreground">
            ראשי
          </Link>
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/countries" className="hover:text-foreground">
            מדינות
          </Link>
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-semibold text-foreground">{unseeded.nameHe}</span>
        </nav>

        <section className="relative h-52 overflow-hidden rounded-xl bg-muted sm:h-72">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getCountryPhoto(unseeded.slug)}
            alt={`${unseeded.nameHe} (${unseeded.nameEn})`}
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
            <h1 className="text-2xl font-extrabold leading-tight sm:text-4xl">
              מדריך {unseeded.nameHe} ({unseeded.nameEn})
            </h1>
            <p className="mt-1 text-xs text-white/90 sm:text-sm">
              {unseeded.regionLabel} · תבנית מדריך המדינה מוכנה לייבוא אוטומטי מ-Joomla
            </p>
          </div>
        </section>

        <div className="rounded-xl border border-border bg-card p-6 space-y-4 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-soft-foreground">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>תצוגת יעד מקדימה</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
              <span>נתיב היסטורי ממופה:</span>
              <code dir="ltr" className="font-mono text-[11px] text-foreground">
                {unseeded.legacyUrl}
              </code>
            </span>
          </div>

          <h2 className="text-xl font-bold text-foreground">
            תבנית המובייל של {unseeded.nameHe} מוכנה לקליטת התכנים מהאתר הקיים
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            הכתובת ההיסטורית של {unseeded.nameHe} הופנתה לכאן אוטומטית בהפניית{" "}
            <code dir="ltr">301</code>. בשלב ההסבה המלא, סקריפט ההמרה מזרים את כל
            פרקי מדריך {unseeded.nameHe} ישירות לתוך התבנית המודרנית שכבר בנויה
            ופעילה בדמו עבור פרו.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/countries/peru"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover"
            >
              <span>לצפייה במדריך המלא של פרו</span>
              <ArrowRight
                className="h-4 w-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/muchicard"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-semibold text-foreground transition hover:bg-muted"
            >
              לאינדקס הטבות מוצ׳יקארד
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Full seeded country (Peru or Brazil/Argentina/Colombia/Mexico/Nicaragua)
  const c = country!;
  const benefits = await getMuchicardBenefits();
  const hasMuchicardBenefits = benefits.some((b) => b.countrySlug === c.slug);
  const muchicardHref = hasMuchicardBenefits
    ? `/muchicard/${c.slug}`
    : "/muchicard";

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
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-5 sm:px-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": jsonLdGraph,
          }),
        }}
      />

      {/* Breadcrumbs */}
      <nav
        aria-label="פירורי לחם"
        className="flex items-center gap-1.5 text-xs text-muted-foreground"
      >
        <Link href="/" className="hover:text-foreground">
          ראשי
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href="/countries" className="hover:text-foreground">
          מדינות
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-semibold text-foreground">{c.nameHe}</span>
      </nav>

      {/* Real Country Photo Hero */}
      <section className="relative h-52 overflow-hidden rounded-xl bg-muted sm:h-72">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getCountryPhoto(c.slug)}
          alt={`${c.nameHe} — ${c.nameEn}`}
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
          <h1 className="text-2xl font-extrabold leading-tight sm:text-4xl text-balance">
            המדריך המלא ל{c.nameHe}
          </h1>
          <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-white/90 sm:text-sm">
            {c.tagline}
          </p>
        </div>
      </section>

      {/* Clean Quick-Facts Strip & Primary Field Actions Below Photo */}
      <section className="space-y-4 rounded-xl border border-border bg-muted p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-md bg-nature-soft px-2 py-0.5 text-[11px] font-semibold text-nature-soft-foreground">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>עונה מומלצת</span>
            </div>
            <div className="text-xs font-semibold text-foreground sm:text-sm">
              {c.bestSeason}
            </div>
          </div>

          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
              <Coins className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>מטבע וכספומטים</span>
            </div>
            <div className="text-xs font-semibold text-foreground sm:text-sm">
              {c.currencyName} ({c.currencyCode})
              {c.zeroFeeAtms && ` · ללא עמלה: ${c.zeroFeeAtms.join(", ")}`}
            </div>
          </div>

          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
              <FileCheck2
                className="h-3.5 w-3.5 text-primary"
                aria-hidden="true"
              />
              <span>אשרות וכניסה</span>
            </div>
            <div className="text-xs font-semibold text-foreground sm:text-sm">
              {c.visaSummary}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 border-t border-border pt-3">
          <a
            href={c.whatsappGroupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-nature px-4 text-xs font-bold text-nature-foreground transition hover:bg-nature-hover"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>הצטרפות לקבוצות הוואטסאפ של {c.nameHe}</span>
          </a>

          <Link
            href={muchicardHref}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-xs font-bold text-foreground transition hover:bg-background"
          >
            <CreditCard className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>{c.benefitsCount}+ הנחות מוצ׳יקארד ב{c.nameHe}</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-primary rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="space-y-6">
        {/* Brazil Carnival 2027 Spotlight */}
        {c.slug === "brazil" && (
          <div
            id="carnival"
            className="scroll-mt-28 space-y-3 rounded-xl border border-accent-soft-border bg-accent-soft p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-md bg-vip-surface px-2.5 py-1 text-xs font-bold text-vip-gold">
                העונה החמה: פברואר 2027
              </span>
              <span className="text-xs font-semibold text-accent-soft-foreground">
                10 מדריכי קרנבל ייעודיים במוצ׳ילר
              </span>
            </div>
            <h2 className="text-lg font-bold text-foreground sm:text-xl">
              ספיישל קרנבל 2027 בברזיל — ריו, סלבדור, פלוריאנופוליס ומורו
            </h2>
            <p className="text-xs leading-relaxed text-foreground/90 sm:text-sm">
              ההכנות לקרנבל 2027 כבר בעיצומן: החדרים בפוסאדות הישראליות
              וכרטיסי הסמבודרום למצעד המנצחות בריו נחטפים חודשים מראש. חברי
              מוצ׳יקארד נהנים מ-60 ₪ הנחה לכרטיסי הקרנבל והנחות לינה מובילות.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href="/muchicard/brazil?cat=carnival"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-vip-gold px-4 text-xs font-bold text-vip-gold-foreground transition hover:bg-vip-gold-hover"
              >
                <span>להטבות וכרטיסי קרנבל 2027 במוצ׳יקארד</span>
                <ArrowRight
                  className="h-3.5 w-3.5 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/muchicard/brazil?cat=hostels"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-xs font-semibold text-foreground transition hover:bg-muted"
              >
                <span>הוסטלים ופוסאדות מומלצות בברזיל</span>
              </Link>
            </div>
          </div>
        )}

        {c.isFullGuideReady ? (
          <PeruGuideInteractive chapters={c.chapters} />
        ) : (
          <div className="space-y-5 rounded-xl border border-border bg-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-soft-foreground">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>תצוגה מקדימה ליעד</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                <span>נתיב היסטורי ממופה:</span>
                <code dir="ltr" className="font-mono text-[11px] text-foreground">
                  {c.legacyUrl}
                </code>
              </span>
            </div>

            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              תבנית המדינה מוכנה — כך ייטען אוטומטית המדריך המלא של {c.nameHe}
            </h2>

            <p className="text-sm leading-relaxed text-muted-foreground">
              כל מדריכי המדינות בנויים על תבנית אחת אחידה ומהירה למובייל: בגרסה
              המלאה כל מאמרי {c.nameHe} מיובאים ישירות לתוך התבנית שכבר פעילה בדמו
              בעמוד פרו (עם סרגל העוגנים הצף ומבנה מאמר רציף ונוח לקריאה).
            </p>

            <div className="space-y-2 rounded-xl bg-muted p-4">
              <div className="text-xs font-bold text-foreground">
                מוקדי העניין המרכזיים במדריך {c.nameHe}:
              </div>
              <div className="flex flex-wrap gap-2">
                {c.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/countries/peru"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover"
              >
                <span>צפה בהדגמה המלאה של מדריך פרו</span>
                <ArrowRight
                  className="h-4 w-4 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href={muchicardHref}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-vip-surface px-5 text-sm font-bold text-vip-gold transition hover:opacity-95"
              >
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                <span>צפה בהטבות האמיתיות של {c.nameHe} במוצ׳יקארד</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
