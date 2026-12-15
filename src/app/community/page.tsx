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
import { InfoCard } from "@/components/ui/info-card";
import { StickySectionTabs } from "@/components/ui/sticky-section-tabs";
import { WarningsListClient } from "@/components/community/WarningsListClient";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "קהילה, מבזקי שטח ואזהרות",
  description:
    "ערוץ העדכונים הרשמי של מוצ׳ילר בוואטסאפ, קהילת הפייסבוק, מבזקי שטח בזמן אמת ואזהרות ודיס-המלצות למטיילים בדרום ומרכז אמריקה.",
  alternates: {
    canonical: "/community",
  },
};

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

      {/* Compact Page Header Band */}
      <header className="bg-background pt-4 pb-3 sm:pt-8 sm:pb-5">
        <div className="mx-auto max-w-6xl space-y-1.5 px-4 sm:px-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="font-heading text-2xl font-extrabold leading-tight text-heading sm:text-4xl">
              קהילה, מבזקים ואזהרות
            </h1>
            <Link
              href="/countries#prep-guides"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-primary hover:underline"
            >
              <span>מחפשים מדריכי הכנה לטיול?</span>
              <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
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

      {/* Band 1: Desktop 2-col Workspace (Community Channels + Live Field Updates) / Stacked cleanly on Mobile */}
      <SectionBand
        id="whatsapp"
        surface="white"
        bordered={false}
        ariaLabelledBy="whatsapp-heading"
        className="scroll-mt-24"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Channels Column */}
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              id="whatsapp-heading"
              title="ערוצי הקהילה הרשמיים"
              subtitle="חיבור ישיר למטיילים שכבר בשטח, התראות בטיחות ועדכונים שוטפים."
            />

            <div className="space-y-4">
              <ActionBanner
                variant="community"
                headingLevel="h3"
                title="ערוץ העדכונים הרשמי של מוצ׳ילר בוואטסאפ"
                subtitle="התראות מזג אוויר, שינויים במעברי גבול, אזהרות בטיחות ועדכוני קרנבל בזמן אמת, בלי רעש ובלי ספאם."
                ctaLabel="הצטרפות לערוץ הרשמי"
                href={whatsappHref}
              />

              <div className="flex flex-col justify-between gap-4 rounded-xl border border-card-edge bg-surface p-5 shadow-card sm:p-6 text-start">
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                      <Users className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-lg font-bold leading-snug text-heading">
                      קהילת הפייסבוק של מוצ׳ילר
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    התייעצות עם מטיילים ותיקים, מציאת שותפים לטרקים ולמסלולים
                    ועדכונים שוטפים מהוסטלים ומעברי גבול.
                  </p>
                </div>

                <a
                  href="https://www.facebook.com/groups/359722214216952/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-card-edge bg-card text-sm font-bold text-primary transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground active:scale-[0.98]"
                >
                  <span>לקהילת הפייסבוק</span>
                  <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="sr-only"> (נפתח בחלון חדש)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Live Field Updates Column */}
          <div id="updates" className="lg:col-span-6 space-y-5 scroll-mt-24">
            <SectionHeading
              id="updates-heading"
              title="מבזקי שטח ועדכונים חמים"
              subtitle="התראות מהיבשת, קרנבל 2027, ונהלי כניסה עדכניים לאתרים מרכזיים."
            />

            <div className="divide-y divide-border overflow-hidden rounded-xl border border-card-edge bg-card shadow-card">
              {hotUpdates.map((upd) => (
                <Link
                  key={upd.id}
                  href={upd.href}
                  className="group flex items-start justify-between gap-4 px-4 py-4 transition hover:bg-muted/70 sm:px-5"
                >
                  <div className="min-w-0 space-y-1.5 text-start">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span
                        className={`font-semibold ${
                          upd.tag === "חירום ובטיחות"
                            ? "rounded-md bg-danger-soft px-2 py-0.5 text-danger-foreground"
                            : "text-heading"
                        }`}
                      >
                        {upd.countryNameHe}
                      </span>
                      <span>{renderBidiText(upd.dateLabel)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-primary">
                        {renderBidiText(upd.tag)}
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
                    className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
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
              className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-primary hover:underline"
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
                    <p className="max-w-4xl">{renderBidiText(warn.details)}</p>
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
