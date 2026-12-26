import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  ChevronLeft,
  Coins,
  CreditCard,
  FileCheck2,
  Info,
  MapPin,
} from "lucide-react";
import {
  getAllLatamDestinations,
  getCountries,
  getCountryBySlug,
  getMuchicardBenefitsByCountry,
  getSafetyWarnings,
  getUnseededCountryMeta,
} from "@/lib/data";
import { PeruGuideInteractive } from "@/components/country/PeruGuideInteractive";
import { Bdi, renderBidiText } from "@/components/ui/bdi";
import { getCountryImage, getCountryImageOrNull } from "@/lib/country-images";
import { SITE_URL } from "@/lib/site";
import { serializeJsonLd } from "@/lib/utils";
import { PageHeader } from "@/components/ui/page-header";
import { SectionBand, SectionHeading } from "@/components/ui/section-band";
import { InfoCard } from "@/components/ui/info-card";
import { ActionBanner } from "@/components/ui/action-banner";
import { CountryFlag } from "@/components/ui/country-flag";

export const revalidate = 3600;

interface CountryPageProps {
  params: Promise<{ slug: string }>;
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
  seeded: {
    slug: string;
    nameHe: string;
    region: "south-america" | "central-america";
    regionLabel: string;
    isFullGuideReady: boolean;
  }[],
  unseededList: {
    slug: string;
    nameHe: string;
    region: "south-america" | "central-america";
    regionLabel: string;
  }[]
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
      ...seeded.filter(
        (s) => s.region === currentRegion && s.slug !== currentSlug
      ),
      ...unseededList.filter(
        (u) => u.region === currentRegion && u.slug !== currentSlug
      ),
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

function formatWarningTitle(title: string): string {
  return title
    .replace(/^סכנת חיים:\s*/, "")
    .replace(/^דיס-המלצה[^:]*:\s*/, "");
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

type SafetyWarningList = Awaited<ReturnType<typeof getSafetyWarnings>>;

function SafetyWarningsBand({
  nameHe,
  warnings,
  zeroFeeAtms,
}: {
  nameHe: string;
  warnings: SafetyWarningList;
  zeroFeeAtms?: string[];
}) {
  return (
    <SectionBand
      id="country-warnings"
      surface="slate"
      ariaLabel="חשוב לדעת לפני שיוצאים"
      className="scroll-mt-28"
    >
      <div className="space-y-5 sm:space-y-7">
        <SectionHeading
          title="חשוב לדעת לפני שיוצאים"
          endSlot={
            <Link
              href="/community#warnings"
              className="group inline-flex min-h-10 w-fit shrink-0 items-center gap-1 whitespace-nowrap text-sm font-bold text-primary hover:underline"
            >
              <span>לכל אזהרות השטח</span>
              <ChevronLeft
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          }
        />

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {zeroFeeAtms && zeroFeeAtms.length > 0 && (
            <InfoCard
              tier="neutral"
              eyebrow="טיפ שטח"
              location={nameHe}
              title="כספומטים ללא עמלה מקומית"
            >
              <p>
                למשיכת מזומן מומלץ להעדיף כספומטים של{" "}
                <Bdi>{zeroFeeAtms.join(", ")}</Bdi> הפטורים מעמלת שימוש מקומית.
              </p>
            </InfoCard>
          )}

          {warnings.map((w) => (
            <InfoCard
              key={w.id}
              tier={w.severity === "critical" ? "danger" : "caution"}
              eyebrow={w.severity === "critical" ? "אזהרת בטיחות" : "שימו לב"}
              location={w.city}
              title={formatWarningTitle(w.title)}
            >
              <p>{w.details}</p>
            </InfoCard>
          ))}
        </div>
      </div>
    </SectionBand>
  );
}

function NextRouteSection({
  currentNameHe,
  items,
  surface = "slate",
  className,
}: {
  currentNameHe: string;
  items: RelatedDestItem[];
  surface?: "white" | "slate";
  className?: string;
}) {
  if (items.length === 0) return null;

  return (
    <SectionBand
      surface={surface}
      ariaLabelledBy="next-route-heading"
      className={className}
    >
      <div className="space-y-5 sm:space-y-6">
        <SectionHeading
          id="next-route-heading"
          title={`היעד הבא במסלול מ${currentNameHe}`}
          subtitle="מדינות סמוכות ותחנות המשך נפוצות ביבשת"
          endSlot={
            <Link
              href="/countries"
              className="group inline-flex min-h-10 w-fit shrink-0 items-center gap-1 whitespace-nowrap text-sm font-bold text-primary hover:underline"
            >
              <span>
                לכל <Bdi>27</Bdi> המדינות
              </span>
              <ChevronLeft
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          }
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map((item) => (
            <Link
              key={item.slug}
              href={`/countries/${item.slug}`}
              className="group bg-card rounded-xl border border-card-edge p-3.5 sm:p-4 shadow-card flex min-h-11 items-center justify-between gap-2 hover:border-primary/50 active:scale-[0.98] transition-all"
            >
              <div className="min-w-0 text-start">
                <div className="flex items-center gap-2">
                  <CountryFlag slug={item.slug} label={item.nameHe} />
                  <span className="font-heading text-sm sm:text-[15px] font-bold text-heading group-hover:text-primary truncate transition-colors">
                    {item.nameHe}
                  </span>
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {item.isFullGuideReady ? "מדריך מלא פעיל" : item.regionLabel}
                </div>
              </div>
              <ChevronLeft
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </SectionBand>
  );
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
  const isSummaryTier = country?.guideTier === "summary";
  const pageTitle = country?.isFullGuideReady
    ? `${nameHe} - מפה, מסלולים, מזג אוויר, ערים והמלצות לינה`
    : isSummaryTier
      ? `${nameHe} - תמצית יעד, עונה מומלצת, ויזה והטבות מוצ׳יקארד`
      : `${nameHe} - מדריך, מוקדי עניין, קהילה והטבות מוצ׳יקארד`;
  const description =
    country?.tagline ??
    unseeded?.tagline ??
    `מדריך מוצ׳ילר ל${nameHe}: מסלולים, מזג אוויר, הוסטלים מומלצים, קהילות וואטסאפ והנחות מוצ׳יקארד.`;
  const ogImage = getCountryImage(slug, nameHe);

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical: `/countries/${slug}`,
    },
    openGraph: {
      type: "article",
      locale: "he_IL",
      siteName: "מוצ׳ילר - דרום ומרכז אמריקה",
      url: `/countries/${slug}`,
      title: `${pageTitle} | מוצ׳ילר`,
      description,
      images: [
        {
          url: ogImage.src.src,
          width: ogImage.src.width,
          height: ogImage.src.height,
          alt: ogImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | מוצ׳ילר`,
      description,
      images: [ogImage.src.src],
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

  // 1. Additional LATAM & Caribbean destinations (21 destinations)
  if (!country && unseeded) {
    const unseededWarnings = await getSafetyWarnings(unseeded.slug);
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
    const unseededPhoto = getCountryImageOrNull(unseeded.slug);

    return (
      <div className="bg-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbLd) }}
        />

        <PageHeader
          variant="country-guide"
          title={unseeded.nameHe}
          subtitle={unseeded.regionLabel}
          heroImage={unseededPhoto}
          breadcrumbs={[
            { label: "מדינות", href: "/countries" },
            { label: unseeded.regionLabel },
            { label: unseeded.nameHe },
          ]}
        />

        <SectionBand
          surface="white"
          bordered={!unseededPhoto}
          ariaLabel={`מוקדי העניין המרכזיים ב${unseeded.nameHe}`}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
            <div className="space-y-6 lg:col-span-7 text-start">
              <div className="space-y-2">
                <h2 className="font-heading text-xl font-bold leading-snug text-heading sm:text-[28px]">
                  {`מוקדי העניין המרכזיים ב${unseeded.nameHe}`}
                </h2>
                <p className="text-sm leading-relaxed text-foreground sm:text-base">
                  {unseeded.tagline ??
                    `תכנון טיול ל${unseeded.nameHe} (${unseeded.regionLabel}). התייעצו עם מטיילים שכבר בשטח בקבוצות הוואטסאפ של מוצ׳ילר ובדקו אילו הנחות מוצ׳יקארד פעילות ביבשת.`}
                </p>
              </div>

              {highlights.length > 0 && (
                <ul className="divide-y divide-border border-y border-border">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 py-3 text-sm font-medium text-heading sm:text-base"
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

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
                <Link
                  href="/muchicard"
                  className="inline-flex min-h-10 items-center gap-1 text-sm font-bold text-primary hover:underline"
                >
                  <span>לאינדקס הטבות מוצ׳יקארד</span>
                  <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  href="/countries/peru"
                  className="inline-flex min-h-10 items-center gap-1 text-sm font-bold text-primary hover:underline"
                >
                  <span>למדריך המלא של פרו</span>
                  <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ActionBanner
                variant="community"
                title="קבוצות הוואטסאפ של היבשת"
                subtitle={`מתכננים את ${unseeded.nameHe}? התייעצו עם מטיילים שכבר בשטח וקבלו עדכונים בזמן אמת.`}
                ctaLabel="לקהילת הוואטסאפ"
                href="/community"
              />
            </div>
          </div>
        </SectionBand>

        {unseededWarnings.length > 0 && (
          <SafetyWarningsBand
            nameHe={unseeded.nameHe}
            warnings={unseededWarnings}
          />
        )}

        <NextRouteSection
          currentNameHe={unseeded.nameHe}
          items={relatedDestinations}
          surface="slate"
        />
      </div>
    );
  }

  // 2. Full seeded country (Peru or Brazil/Argentina/Colombia/Mexico/Nicaragua)
  const c = country!;
  const [countryBenefits, countryWarnings] = await Promise.all([
    getMuchicardBenefitsByCountry(c.slug),
    getSafetyWarnings(c.slug),
  ]);

  const isMuchicardOpen =
    Boolean(c.isMuchiCardLive) && countryBenefits.length > 0;
  const muchicardHref = isMuchicardOpen ? `/muchicard/${c.slug}` : "/muchicard";

  const shortSeason = c.shortSeason ?? c.bestSeason.split("•")[0].trim();
  const visaParts = splitFactDetail(c.visaSummary);
  const heroPhoto = getCountryImage(c.slug, c.nameHe);
  const hasWarningsBand =
    countryWarnings.length > 0 || Boolean(c.zeroFeeAtms?.length);

  const cheatSheetItems = [
    {
      icon: <Calendar className="h-[18px] w-[18px] md:h-5 md:w-5" aria-hidden="true" />,
      label: "עונה מומלצת",
      value: renderBidiText(shortSeason),
    },
    {
      icon: <Coins className="h-[18px] w-[18px] md:h-5 md:w-5" aria-hidden="true" />,
      label: "מטבע",
      value: (
        <>
          {c.currencyName} (<Bdi>{c.currencyCode}</Bdi>)
        </>
      ),
    },
    {
      icon: <FileCheck2 className="h-[18px] w-[18px] md:h-5 md:w-5" aria-hidden="true" />,
      label: "ויזה לישראלים",
      value: visaParts.secondary?.includes("כרטיס יציאה") ? (
        <span>
          {renderBidiText(visaParts.primary)}{" "}
          <Link
            href="/tools#flyout"
            className="text-primary underline decoration-primary/40 underline-offset-2 hover:text-primary-hover"
          >
            (+ כרטיס יציאה <Bdi>FlyOut</Bdi>)
          </Link>
        </span>
      ) : (
        renderBidiText(visaParts.primary)
      ),
    },
    {
      icon: <CreditCard className="h-[18px] w-[18px] md:h-5 md:w-5" aria-hidden="true" />,
      label: "הטבות מוצ׳יקארד",
      value: (
        <Link
          href={muchicardHref}
          className="underline decoration-nature/40 underline-offset-2 hover:text-primary"
        >
          {isMuchicardOpen ? (
            <>
              מעל <Bdi>{c.benefitsCount}</Bdi> הטבות
            </>
          ) : (
            "מועדון מוצ׳יקארד"
          )}
        </Link>
      ),
    },
  ];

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

  const warningsSection = hasWarningsBand && (
    <SafetyWarningsBand
      nameHe={c.nameHe}
      warnings={countryWarnings}
      zeroFeeAtms={c.zeroFeeAtms}
    />
  );

  // Full Guide Country (Peru)
  if (c.isFullGuideReady) {
    return (
      <div className="bg-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd({
              "@context": "https://schema.org",
              "@graph": jsonLdGraph,
            }),
          }}
        />

        <PageHeader
          variant="country-guide"
          title={c.nameHe}
          subtitle={`${c.regionLabel} · מדריך מלא למטייל הישראלי`}
          lastUpdated={c.lastUpdated}
          heroImage={heroPhoto}
          breadcrumbs={[
            { label: "מדינות", href: "/countries" },
            { label: c.regionLabel },
            { label: c.nameHe },
          ]}
          cheatSheetAriaLabel={`שליף מהיר על ${c.nameHe}`}
          cheatSheetItems={cheatSheetItems}
        />

        <PeruGuideInteractive
          chapters={c.chapters}
          mapData={c.mapData}
          subGuides={c.subGuides}
          countryNameHe={c.nameHe}
          muchicardHref={muchicardHref}
          benefitsCount={c.benefitsCount}
          whatsappGroupUrl={c.whatsappGroupUrl}
          hasWarnings={hasWarningsBand}
        />

        {warningsSection}

        <SectionBand
          surface="white"
          ariaLabel="ערוץ העדכונים של מוצ׳ילר בוואטסאפ"
          className="lg:hidden"
        >
          <ActionBanner
            variant="community"
            title="ערוץ העדכונים של מוצ׳ילר בוואטסאפ"
            subtitle="עדכוני שטח, שותפים לטרקים והמלצות בזמן אמת."
            ctaLabel="להצטרפות לערוץ"
            href={c.whatsappGroupUrl}
          />
        </SectionBand>

        <NextRouteSection
          currentNameHe={c.nameHe}
          items={relatedDestinations}
          surface="slate"
        />
      </div>
    );
  }

  // Seeded Country Preview (Brazil, Argentina, Colombia, Mexico, Nicaragua)
  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@graph": jsonLdGraph,
          }),
        }}
      />

      <PageHeader
        variant="country-guide"
        title={c.nameHe}
        subtitle={`${c.regionLabel} · מדריך לתרמילאי הישראלי`}
        lastUpdated={c.lastUpdated}
        heroImage={heroPhoto}
        breadcrumbs={[
          { label: "מדינות", href: "/countries" },
          { label: c.regionLabel },
          { label: c.nameHe },
        ]}
        cheatSheetAriaLabel={`שליף מהיר על ${c.nameHe}`}
        cheatSheetItems={cheatSheetItems}
      />

      <SectionBand
        id="highlights"
        surface="white"
        bordered={false}
        ariaLabel={`מוקדי העניין המרכזיים ב${c.nameHe}`}
        className="scroll-mt-28"
      >
        <div className="space-y-6">
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-lg border border-card-edge bg-surface px-3.5 py-2.5 text-sm leading-relaxed text-muted-foreground text-start"
          >
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span>
              תמצית יעד - המדריך המורחב המלא יעלה לאתר בקרוב
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="space-y-6 lg:col-span-7 text-start">
            <div className="space-y-2">
              <h2 className="font-heading text-xl font-bold leading-snug text-heading sm:text-[28px]">
                {`מוקדי העניין המרכזיים ב${c.nameHe}`}
              </h2>
              <p className="text-sm leading-relaxed text-foreground sm:text-base">
                {c.tagline}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                עונה מומלצת: {renderBidiText(c.bestSeason)} ·{" "}
                {renderBidiText(c.visaSummary)}
              </p>
            </div>

            <ul className="divide-y divide-border border-y border-border">
              {c.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 py-3 text-sm font-medium text-heading sm:text-base"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {c.slug === "brazil" && (
              <div id="carnival" className="scroll-mt-24">
                <InfoCard
                  tier="caution"
                  eyebrow="ספיישל פברואר 2027"
                  location="ריו · סלבדור · פלוריאנופוליס"
                  title="קרנבל 2027 בברזיל"
                >
                  <p>
                    ההכנות לקרנבל <Bdi>2027</Bdi> כבר בעיצומן: החדרים בפוסאדות
                    הישראליות וכרטיסי הסמבודרום למצעד המנצחות בריו נחטפים חודשים
                    מראש. חברי מוצ׳יקארד מקבלים <Bdi>60</Bdi>{"\u00A0"}₪ הנחה
                    לכרטיסי הקרנבל והנחות גם בהוסטלים ובפוסאדות.
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5 pt-3">
                    <Link
                      href={
                        isMuchicardOpen
                          ? `/muchicard/${c.slug}?cat=carnival`
                          : "/muchicard"
                      }
                      className="inline-flex min-h-11 sm:min-h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-vip-gold px-4 text-sm font-bold text-vip-gold-foreground transition hover:bg-vip-gold-hover sm:w-auto"
                    >
                      <span>
                        להטבות וכרטיסי קרנבל <Bdi>2027</Bdi>
                      </span>
                      <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/tools#booking"
                      className="inline-flex min-h-11 sm:min-h-10 w-full items-center justify-center rounded-lg border border-card-edge bg-card px-4 text-sm font-semibold text-heading transition hover:bg-surface sm:w-auto"
                    >
                      <span>הזמנת לינה מראש ב-<Bdi>Booking</Bdi></span>
                    </Link>
                  </div>
                </InfoCard>
              </div>
            )}

            <div className="pt-1">
              <Link
                href="/countries/peru"
                className="inline-flex min-h-10 items-center gap-1 text-sm font-bold text-primary hover:underline"
              >
                <span>מתכננים גם את פרו? למדריך המלא</span>
                <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            id="community-banner"
            className="space-y-4 lg:col-span-5 scroll-mt-28"
          >
            <ActionBanner
              variant="community"
              title="ערוץ העדכונים של מוצ׳ילר בוואטסאפ"
              subtitle="עדכוני שטח, שותפים לטיול והמלצות בזמן אמת."
              ctaLabel="להצטרפות לערוץ"
              href={c.whatsappGroupUrl}
            />

            <ActionBanner
              variant="vip"
              layout="stacked"
              title={`הטבות מוצ׳יקארד ב${c.nameHe}`}
              subtitle={
                <>
                  מעל <Bdi>{c.benefitsCount}</Bdi> הנחות מאומתות בהוסטלים,
                  אטרקציות וטרקים.
                </>
              }
              primaryAction={{
                label: `לכל ההנחות ב${c.nameHe}`,
                href: muchicardHref,
              }}
            />
          </div>
          </div>
        </div>
      </SectionBand>

      {warningsSection}

      <NextRouteSection
        currentNameHe={c.nameHe}
        items={relatedDestinations}
        surface="slate"
      />
    </div>
  );
}
