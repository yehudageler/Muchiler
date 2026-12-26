import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Users } from "lucide-react";
import {
  getHotUpdates,
  getPartnerTools,
  getSafetyWarnings,
} from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import { serializeJsonLd } from "@/lib/utils";
import { renderBidiText } from "@/components/ui/bdi";
import { FadeInSection } from "@/components/motion/MotionPrimitives";
import { SectionBand, SectionHeading } from "@/components/ui/section-band";
import { ActionBanner } from "@/components/ui/action-banner";
import { CountryFlag } from "@/components/ui/country-flag";
import { InfoCard } from "@/components/ui/info-card";
import { StickySectionTabs } from "@/components/ui/sticky-section-tabs";
import { WarningsListClient } from "@/components/community/WarningsListClient";

export const revalidate = 3600;

const PAGE_TITLE = "קהילה, מבזקי שטח ואזהרות";
const PAGE_DESCRIPTION =
  "ערוץ העדכונים הרשמי של מוצ׳ילר בוואטסאפ, קהילת הפייסבוק, מבזקי שטח בזמן אמת ואזהרות ודיס-המלצות למטיילים בדרום ומרכז אמריקה.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/community",
  },
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: "מוצ׳ילר - דרום ומרכז אמריקה",
    url: "/community",
    title: `${PAGE_TITLE} | מוצ׳ילר`,
    description: PAGE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | מוצ׳ילר`,
    description: PAGE_DESCRIPTION,
  },
};

const COUNTRY_FLAG_SLUGS: Record<string, string> = {
  "צ׳ילה": "chile",
  ברזיל: "brazil",
  פרו: "peru",
  קובה: "cuba",
  ארגנטינה: "argentina",
  קולומביה: "colombia",
  מקסיקו: "mexico",
  בוליביה: "bolivia",
  אקוודור: "ecuador",
  "קוסטה ריקה": "costa-rica",
  גואטמלה: "guatemala",
  פנמה: "panama",
  ניקרגואה: "nicaragua",
  אורוגוואי: "uruguay",
};

function getUpdateTagClass(tag: string): string {
  if (tag === "חירום ובטיחות") {
    return "border-danger-soft-border bg-danger-soft text-danger-foreground";
  }
  if (tag.includes("קרנבל")) {
    return "border-accent-soft-border bg-accent-soft text-accent-soft-foreground";
  }
  return "border-nature-soft-border bg-nature-soft text-nature-soft-foreground";
}

function formatWarningTitle(title: string): string {
  return title
    .replace(/^סכנת חיים:\s*/, "")
    .replace(/^דיס-המלצה[^:]*:\s*/, "");
}

function formatWarningLocation(countryNameHe: string, city: string): string {
  return city === "כללי" ? countryNameHe : `${countryNameHe} · ${city}`;
}

export default async function CommunityPage() {
  const [hotUpdates, safetyWarnings, tools] = await Promise.all([
    getHotUpdates(),
    getSafetyWarnings(),
    getPartnerTools(),
  ]);

  const whatsappChannel = tools.find((t) => t.id === "whatsapp-hub");
  const whatsappHref =
    whatsappChannel?.href ??
    "https://whatsapp.com/channel/0029VaJj0X7Fi8xk9SazhZ04";

  const criticalWarnings = safetyWarnings.filter(
    (w) => w.severity === "critical"
  );
  const standardWarnings = safetyWarnings
    .filter((w) => w.severity !== "critical")
    .map((w) => ({
      id: w.id,
      countrySlug: w.countrySlug,
      countryNameHe: w.countryNameHe,
      location: formatWarningLocation(w.countryNameHe, w.city),
      title: formatWarningTitle(w.title),
      details: w.details,
    }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ראשי", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "קהילה ואזהרות",
            item: `${SITE_URL}/community`,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "קהילה, מבזקי שטח ואזהרות",
        description:
          "ערוץ העדכונים הרשמי של מוצ׳ילר בוואטסאפ, קהילת הפייסבוק, מבזקי שטח בזמן אמת ואזהרות ודיס-המלצות מהשטח.",
        url: `${SITE_URL}/community`,
      },
    ],
  };

  return (
    <div dir="rtl" lang="he" className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      {/* Warm Editorial Page Header Band */}
      <header className="border-b border-card-edge bg-surface pt-5 pb-4 sm:pt-9 sm:pb-7">
        <div className="mx-auto max-w-6xl space-y-2 px-4 sm:px-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-nature">
            <span
              className="live-dot-pulse h-2 w-2 shrink-0 rounded-full bg-nature"
              aria-hidden="true"
            />
            <span>עדכונים חיים מהיבשת</span>
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="font-heading text-2xl font-extrabold leading-tight text-heading sm:text-4xl">
              קהילה, מבזקים ואזהרות
            </h1>
            <Link
              href="/countries#prep-guides"
              className="group inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-primary hover:underline"
            >
              <span>מחפשים מדריכי הכנה לטיול?</span>
              <ChevronLeft
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            ערוצי הוואטסאפ והפייסבוק, עדכונים חמים בזמן אמת ואזהרות שטח
            מאומתות.
          </p>
        </div>
      </header>

      {/* Mobile-Only Sticky ScrollSpy Tab Bar */}
      <StickySectionTabs
        className="lg:hidden"
        ariaLabel="ניווט מהיר בקהילה ובאזהרות"
        tabs={[
          { id: "whatsapp", label: "קהילה" },
          { id: "updates", label: "מבזקים" },
          { id: "warnings", label: "אזהרות" },
        ]}
      />

      {/* Band 1: Balanced Side-by-Side Community Channels */}
      <SectionBand
        id="whatsapp"
        surface="white"
        bordered={false}
        padding="compact"
        ariaLabelledBy="whatsapp-heading"
        className="scroll-mt-24 sm:py-10"
      >
        <div className="space-y-4 sm:space-y-5">
          <SectionHeading
            id="whatsapp-heading"
            title="ערוצי הקהילה הרשמיים"
            subtitle="חיבור ישיר למטיילים שכבר בשטח, התראות בטיחות ועדכונים שוטפים."
          />

          <div className="grid grid-cols-1 gap-3.5 sm:gap-5 md:grid-cols-2 md:items-stretch">
            <ActionBanner
              variant="community"
              headingLevel="h3"
              title="ערוץ העדכונים הרשמי של מוצ׳ילר בוואטסאפ"
              subtitle="התראות מזג אוויר, שינויים במעברי גבול, אזהרות בטיחות ועדכוני קרנבל בזמן אמת, בלי רעש ובלי ספאם."
              ctaLabel="הצטרפות לערוץ הרשמי"
              href={whatsappHref}
              className="flex h-full flex-col justify-between p-4 sm:p-7 space-y-3 sm:space-y-4"
            />

            <div className="flex h-full flex-col justify-between gap-4 rounded-xl border border-primary-soft-border bg-primary-soft/75 p-4 text-start sm:p-7">
              <div className="space-y-1.5 sm:space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-soft-foreground">
                  <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>קהילת מטיילים · פייסבוק</span>
                </div>
                <h3 className="font-heading text-lg font-bold leading-snug text-heading sm:text-[22px]">
                  קהילת הפייסבוק של מוצ׳ילר
                </h3>
                <p className="text-sm leading-relaxed text-foreground/85 sm:text-[15px]">
                  התייעצות עם מטיילים ותיקים, מציאת שותפים לטרקים ולמסלולים
                  ועדכונים שוטפים מהוסטלים ומעברי גבול.
                </p>
              </div>

              <a
                href="https://www.facebook.com/groups/359722214216952/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-primary text-sm font-bold text-primary-foreground transition-all hover:bg-primary-hover active:scale-[0.98] sm:text-[15px]"
              >
                <span>לקהילת הפייסבוק</span>
                <ChevronLeft
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
                <span className="sr-only"> (נפתח בחלון חדש)</span>
              </a>
            </div>
          </div>
        </div>
      </SectionBand>

      {/* Band 2: Full-Width 2x2 Editorial Field Dispatch Grid */}
      <SectionBand
        id="updates"
        surface="white"
        bordered={true}
        ariaLabelledBy="updates-heading"
        className="scroll-mt-24"
      >
        <div className="space-y-5">
          <SectionHeading
            id="updates-heading"
            title="מבזקי שטח ועדכונים חמים"
            subtitle="התראות מהיבשת, קרנבל 2027, ונהלי כניסה עדכניים לאתרים מרכזיים."
          />

          <div className="grid grid-cols-1 divide-y divide-card-edge border-t border-card-edge md:grid-cols-2 md:divide-y-0">
            {hotUpdates.map((upd, idx) => {
              const bottomRowStart =
                hotUpdates.length - (hotUpdates.length % 2 === 0 ? 2 : 1);
              const hasDesktopBottomBorder = idx < bottomRowStart;
              const flagSlug = COUNTRY_FLAG_SLUGS[upd.countryNameHe] ?? "";

              return (
                <Link
                  key={upd.id}
                  href={upd.href}
                  className={`group flex items-start justify-between gap-4 py-4 md:py-6 md:odd:pe-8 md:even:ps-8 md:even:border-s md:even:border-card-edge transition-colors ${
                    hasDesktopBottomBorder
                      ? "md:border-b md:border-card-edge"
                      : ""
                  }`}
                >
                  <div className="min-w-0 space-y-2 text-start">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-bold text-heading">
                        <CountryFlag
                          slug={flagSlug}
                          className="w-[18px] h-[13px]"
                        />
                        <span>{upd.countryNameHe}</span>
                      </span>
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${getUpdateTagClass(
                          upd.tag
                        )}`}
                      >
                        {renderBidiText(upd.tag)}
                      </span>
                      <span className="text-muted-foreground tabular-nums">
                        {renderBidiText(upd.dateLabel)}
                      </span>
                    </div>
                    <h3 className="font-heading text-sm font-bold text-heading transition-colors group-hover:text-primary sm:text-base">
                      {renderBidiText(upd.title)}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {renderBidiText(upd.summary)}
                    </p>
                  </div>

                  <ChevronLeft
                    className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-x-0.5 group-hover:text-primary motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </SectionBand>

      {/* Band 2: Field Warnings & Blacklist Advisories (Locked InfoCard Ladder on Surface) */}
      <SectionBand
        id="warnings"
        surface="slate"
        ariaLabelledBy="warnings-heading"
        className="scroll-mt-24"
      >
        <FadeInSection className="space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              id="warnings-heading"
              title="אזהרות ודיס-המלצות מהשטח"
              subtitle="דיווחים מאומתים של מטיילים מהשטח על ספקים, אטרקציות ומקומות שכדאי להימנע מהם או לנהוג בהם במשנה זהירות."
            />
            <Link
              href="/about#contact"
              className="inline-flex min-h-10 shrink-0 items-center gap-1 text-sm font-bold text-primary hover:underline"
            >
              <span>דיווח על מקרה חדש</span>
              <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          {criticalWarnings.length > 0 && (
            <div className="space-y-4">
              {criticalWarnings.map((warn) => (
                <div key={warn.id} id={warn.id} className="scroll-mt-24">
                  <InfoCard
                    tier="danger"
                    eyebrow="סכנת חיים · אזהרה קריטית"
                    location={formatWarningLocation(
                      warn.countryNameHe,
                      warn.city
                    )}
                    title={formatWarningTitle(warn.title)}
                  >
                    <p className="max-w-prose">{renderBidiText(warn.details)}</p>
                  </InfoCard>
                </div>
              ))}
            </div>
          )}

          <WarningsListClient warnings={standardWarnings} />
        </FadeInSection>
      </SectionBand>
    </div>
  );
}
