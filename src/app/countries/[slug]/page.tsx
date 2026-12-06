import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  Coins,
  CreditCard,
  FileCheck2,
  MapPin,
  MessageCircle,
} from "lucide-react";
import {
  getAllLatamDestinations,
  getCountries,
  getCountryBySlug,
  getMuchicardBenefits,
  getUnseededCountryMeta,
} from "@/lib/data";
import { PeruGuideInteractive } from "@/components/country/PeruGuideInteractive";
import { Bdi } from "@/components/motion/MotionPrimitives";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

interface CountryPageProps {
  params: Promise<{ slug: string }>;
}

const COUNTRY_PHOTO_MAP: Record<string, string> = {
  peru: "/images/country-peru.webp",
  brazil: "/images/country-brazil.webp",
  argentina: "/images/country-argentina.webp",
  colombia: "/images/country-colombia.webp",
  mexico: "/images/country-mexico.webp",
  nicaragua: "/images/country-nicaragua.webp",
};

function getCountryPhoto(slug: string): string {
  return COUNTRY_PHOTO_MAP[slug] ?? "/images/hero-andes.webp";
}

const NEIGHBORING_SLUGS: Record<string, string[]> = {
  peru: ["bolivia", "ecuador", "chile", "colombia"],
  brazil: ["argentina", "uruguay", "colombia", "peru"],
  argentina: ["chile", "brazil", "uruguay", "bolivia"],
  colombia: ["ecuador", "peru", "panama", "brazil"],
  mexico: ["guatemala", "belize", "cuba", "nicaragua"],
  nicaragua: ["costa-rica", "guatemala", "honduras", "mexico"],
  bolivia: ["peru", "chile", "argentina", "brazil"],
  chile: ["argentina", "peru", "bolivia", "antarctica"],
  ecuador: ["peru", "colombia", "galapagos", "bolivia"],
  uruguay: ["argentina", "brazil", "chile", "paraguay"],
  guatemala: ["mexico", "belize", "nicaragua", "el-salvador"],
  "costa-rica": ["nicaragua", "panama", "guatemala", "mexico"],
  panama: ["costa-rica", "colombia", "nicaragua", "cuba"],
};

interface RelatedDestItem {
  slug: string;
  nameHe: string;
  regionLabel: string;
  isFullGuideReady?: boolean;
}

function getRelatedDestinations(
  currentSlug: string,
  currentRegion: "south-america" | "central-america",
  seeded: { slug: string; nameHe: string; region: "south-america" | "central-america"; regionLabel: string; isFullGuideReady: boolean }[],
  unseededList: { slug: string; nameHe: string; region: "south-america" | "central-america"; regionLabel: string }[]
): RelatedDestItem[] {
  const bySlug = new Map<string, RelatedDestItem>();
  for (const s of seeded) {
    bySlug.set(s.slug, {
      slug: s.slug,
      nameHe: s.nameHe,
      regionLabel: s.regionLabel,
      isFullGuideReady: s.isFullGuideReady,
    });
  }
  for (const u of unseededList) {
    if (!bySlug.has(u.slug)) {
      bySlug.set(u.slug, {
        slug: u.slug,
        nameHe: u.nameHe,
        regionLabel: u.regionLabel,
      });
    }
  }

  const preferred = NEIGHBORING_SLUGS[currentSlug] ?? [];
  const results: RelatedDestItem[] = [];
  for (const slug of preferred) {
    const item = bySlug.get(slug);
    if (item && slug !== currentSlug) {
      results.push(item);
    }
  }

  if (results.length < 4) {
    const fallbackPool = [
      ...seeded.filter((s) => s.region === currentRegion && s.slug !== currentSlug),
      ...unseededList.filter((u) => u.region === currentRegion && u.slug !== currentSlug),
      ...seeded.filter((s) => s.slug !== currentSlug),
    ];
    for (const candidate of fallbackPool) {
      if (results.length >= 4) break;
      if (!results.some((r) => r.slug === candidate.slug)) {
        const item = bySlug.get(candidate.slug);
        if (item) results.push(item);
      }
    }
  }

  return results.slice(0, 4);
}

function NextRouteSection({
  currentNameHe,
  items,
}: {
  currentNameHe: string;
  items: RelatedDestItem[];
}) {
  if (items.length === 0) return null;
  return (
    <section
      aria-labelledby="next-route-heading"
      className="space-y-4 border-t border-border pt-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="space-y-1">
          <h2
            id="next-route-heading"
            className="text-lg font-bold text-foreground sm:text-xl"
          >
            היעד הבא במסלול {`מ${currentNameHe}`}
          </h2>
          <p className="text-xs text-muted-foreground sm:text-sm">
            מדינות סמוכות ותחנות המשך נפוצות ביבשת
          </p>
        </div>
        <Link
          href="/countries"
          className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
        >
          <span>לכל 27 המדינות</span>
          <ArrowRight
            className="h-3.5 w-3.5 rtl:rotate-180"
            aria-hidden="true"
          />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {items.map((item) => (
          <Link
            key={item.slug}
            href={`/countries/${item.slug}`}
            className="group flex flex-col justify-between gap-2 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/60 hover:bg-muted/40"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                  {item.nameHe}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary rtl:rotate-180"
                  aria-hidden="true"
                />
              </div>
              <div className="text-xs text-muted-foreground">
                {item.isFullGuideReady ? "מדריך מלא פעיל" : item.regionLabel}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function splitFactDetail(text: string): { primary: string; secondary?: string } {
  if (text.includes("•")) {
    const [first, ...rest] = text.split("•");
    return { primary: first.trim(), secondary: rest.join(" • ").trim() };
  }
  if (text.includes("+")) {
    const [first, ...rest] = text.split("+");
    return { primary: first.trim(), secondary: rest.join(" + ").trim() };
  }
  return { primary: text };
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
    unseeded?.tagline ??
    `מדריך מוצ׳ילר ל${nameHe}: מסלולים, מזג אוויר, הוסטלים מומלצים, קהילות וואטסאפ והנחות מוצ׳יקארד.`;

  return {
    title: `${nameHe} - מפה, מסלולים, מזג אוויר, ערים והמלצות לינה`,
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

  const [allSeededCountries, allUnseededDestinations] = await Promise.all([
    getCountries(),
    Promise.resolve(getAllLatamDestinations()),
  ]);

  const relatedDestinations = getRelatedDestinations(
    country?.slug ?? unseeded!.slug,
    country?.region ?? unseeded!.region,
    allSeededCountries,
    allUnseededDestinations
  );

  const siteUrl = SITE_URL;

  // Traveler-first preview for additional LATAM & Caribbean destinations (e.g. Bolivia, Chile, Ecuador)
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

    const highlights = unseeded.highlights ?? [];
    const unseededPhoto = COUNTRY_PHOTO_MAP[unseeded.slug];

    return (
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-4 sm:px-6 sm:py-8">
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
          <ChevronRight
            className="h-3.5 w-3.5 rtl:rotate-180"
            aria-hidden="true"
          />
          <Link href="/countries" className="hover:text-foreground">
            מדינות
          </Link>
          <ChevronRight
            className="h-3.5 w-3.5 rtl:rotate-180"
            aria-hidden="true"
          />
          <span className="font-semibold text-foreground">
            {unseeded.nameHe}
          </span>
        </nav>

        {unseededPhoto ? (
          <section className="relative h-52 overflow-hidden rounded-xl bg-vip-surface sm:h-72">
            <Image
              src={unseededPhoto}
              alt={`${unseeded.nameHe} - ${unseeded.nameEn}`}
              fill
              priority
              fetchPriority="high"
              quality={78}
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h1 className="text-balance text-2xl font-extrabold leading-tight sm:text-4xl">
                  {unseeded.nameHe}
                </h1>
                <span className="text-xs font-medium text-white/80 sm:text-sm">
                  {unseeded.regionLabel}
                </span>
              </div>
              {unseeded.tagline && (
                <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-white/90 sm:text-sm">
                  {unseeded.tagline}
                </p>
              )}
            </div>
          </section>
        ) : (
          <section className="relative overflow-hidden rounded-xl bg-vip-surface px-5 py-8 text-vip-foreground sm:px-8 sm:py-12">
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-vip-gold/10"
              aria-hidden="true"
            />
            <div className="relative space-y-2">
              <h1 className="text-balance text-3xl font-extrabold leading-tight sm:text-5xl">
                {unseeded.nameHe}
              </h1>
              <p className="text-sm font-medium text-vip-foreground/75">
                {unseeded.regionLabel} · <Bdi>{unseeded.nameEn}</Bdi>
              </p>
              {unseeded.tagline && (
                <p className="max-w-3xl text-sm leading-relaxed text-vip-foreground/85 sm:text-base">
                  {unseeded.tagline}
                </p>
              )}
            </div>
          </section>
        )}

        <section className="space-y-6 pt-2">
          <div className="space-y-2">
            <h2 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
              {`מוקדי העניין המרכזיים ב${unseeded.nameHe}`}
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {unseeded.tagline ??
                `תכנון טיול ל${unseeded.nameHe} (${unseeded.regionLabel}). התייעצו עם מטיילים שכבר בשטח בקבוצות הוואטסאפ של מוצ׳ילר ובדקו אילו הנחות מוצ׳יקארד פעילות ביבשת.`}
            </p>
          </div>

          {highlights.length > 0 && (
            <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 border-b border-border/70 py-2.5 text-sm font-medium text-foreground"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
            <Link
              href="/community"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-nature px-4 text-sm font-bold text-nature-foreground transition hover:bg-nature-hover sm:min-h-10 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>קבוצות הוואטסאפ של היבשת</span>
            </Link>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <Link
                href="/muchicard"
                className="inline-flex min-h-10 items-center gap-1 text-sm font-bold text-primary hover:underline"
              >
                <span>לאינדקס הטבות מוצ׳יקארד</span>
                <ArrowRight
                  className="h-3.5 w-3.5 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/countries/peru"
                className="inline-flex min-h-10 items-center gap-1 text-sm font-bold text-primary hover:underline"
              >
                <span>למדריך המלא של פרו</span>
                <ArrowRight
                  className="h-3.5 w-3.5 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </section>

        <NextRouteSection
          currentNameHe={unseeded.nameHe}
          items={relatedDestinations}
        />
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

  const shortSeason = c.shortSeason ?? c.bestSeason.split("•")[0].trim();
  const visaParts = splitFactDetail(c.visaSummary);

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
            text: "חודשי יוני-ספטמבר (החורף בהרים) הם העונה היבשה והמומלצת ביותר לטרקים בהווארז ובקוסקו.",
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
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-4 sm:px-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": jsonLdGraph,
          }),
        }}
      />

      {/* Breadcrumbs + Last Updated */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <nav
          aria-label="פירורי לחם"
          className="flex items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Link href="/" className="hover:text-foreground">
            ראשי
          </Link>
          <ChevronRight
            className="h-3.5 w-3.5 rtl:rotate-180"
            aria-hidden="true"
          />
          <Link href="/countries" className="hover:text-foreground">
            מדינות
          </Link>
          <ChevronRight
            className="h-3.5 w-3.5 rtl:rotate-180"
            aria-hidden="true"
          />
          <span className="font-semibold text-foreground">{c.nameHe}</span>
        </nav>

        {c.lastUpdated && (
          <span className="text-xs font-medium text-muted-foreground">
            עודכן: {c.lastUpdated}
          </span>
        )}
      </div>

      {/* Real Country Photo Hero */}
      <section className="relative h-52 overflow-hidden rounded-xl bg-vip-surface sm:h-72">
        <Image
          src={getCountryPhoto(c.slug)}
          alt={`${c.nameHe} - ${c.nameEn}`}
          fill
          priority
          fetchPriority="high"
          quality={78}
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
          <h1 className="text-balance text-2xl font-extrabold leading-tight sm:text-4xl">
            {`המדריך המלא ל${c.nameHe}`}
          </h1>
          <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-white/90 sm:text-sm">
            {c.tagline}
          </p>
        </div>
      </section>

      {/* Lonely Planet 4-Column Quick-Facts Strip + Clean Field Actions */}
      <section
        aria-label={`נתוני מפתח ל${c.nameHe}`}
        className="overflow-hidden rounded-xl border border-border bg-card"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border">
          {/* 1. Best Season */}
          <div className="space-y-1 border-b border-e border-border p-3 sm:space-y-1.5 sm:p-4 lg:border-b-0 lg:border-e-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              <Calendar
                className="h-3.5 w-3.5 shrink-0 text-nature"
                aria-hidden="true"
              />
              <span>עונה מומלצת</span>
            </div>
            <div className="text-sm font-bold text-foreground">
              {shortSeason}
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {c.bestSeason}
            </p>
          </div>

          {/* 2. Currency & Zero-Fee ATMs */}
          <div className="space-y-1 border-b border-border p-3 sm:space-y-1.5 sm:p-4 lg:border-b-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              <Coins
                className="h-3.5 w-3.5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>מטבע וכספומטים</span>
            </div>
            <div className="text-sm font-bold text-foreground">
              {c.currencyName} (<Bdi>{c.currencyCode}</Bdi>)
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {c.zeroFeeAtms && c.zeroFeeAtms.length > 0
                ? `ללא עמלה: ${c.zeroFeeAtms.join(", ")}`
                : "מומלץ להשתמש בכרטיס עם עמלת מט״ח נמוכה"}
            </p>
          </div>

          {/* 3. Visa & Entry */}
          <div className="space-y-1 border-e border-border p-3 sm:space-y-1.5 sm:p-4 lg:border-e-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              <FileCheck2
                className="h-3.5 w-3.5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>ויזה וכניסה</span>
            </div>
            <div className="text-sm font-bold text-foreground">
              {visaParts.primary}
            </div>
            {visaParts.secondary && (
              <p className="text-xs leading-relaxed text-muted-foreground">
                {visaParts.secondary}
              </p>
            )}
          </div>

          {/* 4. MuchiCard Benefits */}
          <div className="space-y-1 p-3 sm:space-y-1.5 sm:p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              <CreditCard
                className="h-3.5 w-3.5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>הטבות מוצ׳יקארד</span>
            </div>
            <div className="text-sm font-bold text-foreground">
              מעל <Bdi>{c.benefitsCount}</Bdi> עסקים
            </div>
            <Link
              href={muchicardHref}
              className="inline-flex min-h-9 items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              <span>{`לכל ההנחות ב${c.nameHe}`}</span>
              <ArrowRight
                className="h-3.5 w-3.5 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Paired Field Actions Bar */}
        <div className="flex flex-wrap items-center gap-2.5 border-t border-border bg-muted px-4 py-3 sm:px-5">
          <a
            href={c.whatsappGroupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-nature px-4 text-sm font-bold text-nature-foreground transition hover:bg-nature-hover sm:min-h-10 sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>הצטרפות לקבוצות הוואטסאפ של {c.nameHe}</span>
          </a>

          <Link
            href={muchicardHref}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-bold text-foreground transition hover:bg-background sm:min-h-10 sm:w-auto"
          >
            <CreditCard
              className="h-4 w-4 text-primary"
              aria-hidden="true"
            />
            <span>
              מעל <Bdi>{c.benefitsCount}</Bdi> {`הנחות מוצ׳יקארד ב${c.nameHe}`}
            </span>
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
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-foreground sm:text-xl">
                ספיישל קרנבל 2027 בברזיל: ריו, סלבדור, פלוריאנופוליס ומורו
              </h2>
              <p className="text-xs font-semibold text-accent-soft-foreground sm:text-sm">
                העונה החמה: פברואר 2027 · 10 מדריכי קרנבל ייעודיים במוצ׳ילר
              </p>
            </div>
            <p className="text-xs leading-relaxed text-foreground/90 sm:text-sm">
              ההכנות לקרנבל 2027 כבר בעיצומן: החדרים בפוסאדות הישראליות
              וכרטיסי הסמבודרום למצעד המנצחות בריו נחטפים חודשים מראש. חברי
              מוצ׳יקארד מקבלים <Bdi>₪60</Bdi> הנחה לכרטיסי הקרנבל והנחות גם
              בהוסטלים ובפוסאדות.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href="/muchicard/brazil?cat=carnival"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-vip-gold px-4 text-sm font-bold text-vip-gold-foreground transition hover:bg-vip-gold-hover sm:min-h-10 sm:w-auto"
              >
                <span>להטבות וכרטיסי קרנבל 2027 במוצ׳יקארד</span>
                <ArrowRight
                  className="h-3.5 w-3.5 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/muchicard/brazil?cat=hostels"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-semibold text-foreground transition hover:bg-muted sm:min-h-10 sm:w-auto"
              >
                <span>הוסטלים ופוסאדות מומלצות בברזיל</span>
              </Link>
            </div>
          </div>
        )}

        {c.isFullGuideReady ? (
          <PeruGuideInteractive
            chapters={c.chapters}
            mapData={c.mapData}
            countryNameHe={c.nameHe}
            muchicardHref={muchicardHref}
            benefitsCount={c.benefitsCount}
            whatsappGroupUrl={c.whatsappGroupUrl}
          />
        ) : (
          <section className="space-y-6 pt-2">
            <div className="space-y-2">
              <h2 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
                {`מוקדי העניין המרכזיים ב${c.nameHe}`}
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {c.tagline}{" "}
                {`לפני שסוגרים טיסות ולינה, שווה לעבור על ההנחות הפעילות של מוצ׳יקארד ב${c.nameHe} ולהתעדכן בזמן אמת בקבוצות הוואטסאפ של המטיילים בשטח.`}
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {c.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 border-b border-border/70 py-2.5 text-sm font-medium text-foreground"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
              <Link
                href={muchicardHref}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-vip-surface px-5 text-sm font-bold text-vip-gold transition hover:opacity-95 sm:min-h-10 sm:w-auto"
              >
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                <span>
                  מעל <Bdi>{c.benefitsCount}</Bdi> {`הנחות מוצ׳יקארד ב${c.nameHe}`}
                </span>
              </Link>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                <Link
                  href="/community"
                  className="inline-flex min-h-10 items-center gap-1 text-sm font-bold text-primary hover:underline"
                >
                  <span>קהילות הוואטסאפ של היבשת</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/countries/peru"
                  className="inline-flex min-h-10 items-center gap-1 text-sm font-bold text-primary hover:underline"
                >
                  <span>מתכננים גם את פרו? למדריך המלא</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>

      <NextRouteSection
        currentNameHe={c.nameHe}
        items={relatedDestinations}
      />
    </div>
  );
}
