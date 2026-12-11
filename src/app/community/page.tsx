import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { ChevronLeft, MessageCircle, Users } from "lucide-react";
import {
  getCommunityGuides,
  getHotUpdates,
  getPartnerTools,
  getSafetyWarnings,
} from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import {
  GUIDE_IMAGES,
  HERO_ANDES_IMAGE,
  type CountryImageAsset,
} from "@/lib/country-images";
import { Bdi, FadeInSection } from "@/components/motion/MotionPrimitives";
import { SectionBand, SectionHeading } from "@/components/ui/section-band";
import { ActionBanner } from "@/components/ui/action-banner";
import { PhotoCard } from "@/components/ui/photo-card";
import { InfoCard } from "@/components/ui/info-card";
import { StickySectionTabs } from "@/components/ui/sticky-section-tabs";
import { WarningsListClient } from "@/components/community/WarningsListClient";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "קבוצות וואטסאפ, עדכוני שטח ומדריכים",
  description:
    "ערוץ העדכונים הרשמי של מוצ׳ילר בוואטסאפ, קהילת הפייסבוק, מבזקי שטח בזמן אמת, אזהרות ודיס-המלצות מהשטח ומדריכים כלליים לתכנון הטיול בדרום ומרכז אמריקה.",
  alternates: {
    canonical: "/community",
  },
};

const GUIDE_IMAGE_MAP: Record<string, CountryImageAsset> = GUIDE_IMAGES;

function formatWarningTitle(title: string): string {
  return title
    .replace(/^סכנת חיים:\s*/, "")
    .replace(/^דיס-המלצה[^:]*:\s*/, "");
}

function formatWarningLocation(countryNameHe: string, city: string): string {
  return city === "כללי" ? countryNameHe : `${countryNameHe} · ${city}`;
}

const BIDI_LTR_SEGMENT_RE =
  /([A-Za-z][A-Za-z0-9]*(?:\s+[A-Za-z0-9]+)*|\d{1,2}\.\d{1,2}\.\d{2,4})/g;

function renderBidiText(text: string): React.ReactNode {
  const parts = text.split(BIDI_LTR_SEGMENT_RE);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <bdi key={idx} dir="ltr">
        {part}
      </bdi>
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    )
  );
}

export default async function CommunityPage() {
  const [hotUpdates, safetyWarnings, communityGuides, tools] =
    await Promise.all([
      getHotUpdates(),
      getSafetyWarnings(),
      getCommunityGuides(),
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
            name: "קבוצות ומדריכים",
            item: `${SITE_URL}/community`,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "קבוצות וואטסאפ, עדכוני שטח ומדריכים",
        description:
          "ערוץ העדכונים הרשמי של מוצ׳ילר בוואטסאפ, קהילת הפייסבוק, מבזקי שטח בזמן אמת, אזהרות ודיס-המלצות מהשטח ומדריכים כלליים לתכנון הטיול בדרום ומרכז אמריקה.",
        url: `${SITE_URL}/community`,
      },
    ],
  };

  return (
    <div dir="rtl" lang="he" className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Compact Page Header Band */}
      <header className="bg-background pt-4 pb-3 sm:pt-8 sm:pb-4">
        <div className="mx-auto max-w-6xl space-y-1 px-4 sm:px-6">
          <h1 className="font-heading text-2xl font-extrabold leading-tight text-heading sm:text-4xl">
            קהילה, עדכונים ומדריכים
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            ערוצי וואטסאפ ופייסבוק, מבזקי שטח, מדריכי הכנה ואזהרות למטיילים.
          </p>
        </div>
      </header>

      {/* Sticky ScrollSpy Underline Tab Bar */}
      <StickySectionTabs
        ariaLabel="ניווט מהיר בקהילה ובמדריכים"
        tabs={[
          { id: "whatsapp", label: "קהילה" },
          { id: "updates", label: "מבזקים" },
          { id: "guides", label: "מדריכים" },
          { id: "warnings", label: "אזהרות" },
          { id: "contact", label: "צור קשר" },
        ]}
      />

      {/* Band 1: WhatsApp & Facebook Community (White) */}
      <SectionBand
        id="whatsapp"
        surface="white"
        bordered={false}
        ariaLabelledBy="whatsapp-heading"
        className="scroll-mt-28"
      >
        <div className="space-y-6">
          <SectionHeading
            id="whatsapp-heading"
            title="ערוצי הקהילה הרשמיים"
            subtitle="חיבור ישיר למטיילים שכבר בשטח, התראות בטיחות ועדכונים שוטפים מכל רחבי אמריקה הלטינית."
          />

          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ActionBanner
                variant="community"
                headingLevel="h3"
                title="ערוץ העדכונים הרשמי של מוצ׳ילר בוואטסאפ"
                subtitle="התראות מזג אוויר, שינויים במעברי גבול, אזהרות בטיחות ועדכוני קרנבל בזמן אמת, בלי רעש ובלי ספאם."
                ctaLabel="הצטרפות לערוץ הרשמי"
                href={whatsappHref}
                className="flex h-full flex-col justify-between"
              />
            </div>

            <div className="lg:col-span-6">
              <div className="flex h-full flex-col justify-between gap-4 rounded-xl border border-card-edge bg-surface p-5 shadow-card sm:p-7 text-start">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                      <Users className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-lg sm:text-[22px] font-bold leading-snug text-heading">
                      קהילת הפייסבוק של מוצ׳ילר
                    </h3>
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                    התייעצות עם מטיילים ותיקים, מציאת שותפים לטרקים ולמסלולים
                    ועדכונים שוטפים מהוסטלים ומעברי גבול.
                  </p>
                </div>

                <a
                  href="https://www.facebook.com/groups/359722214216952/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-card-edge bg-card text-sm sm:text-[15px] font-bold text-primary transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground active:scale-[0.98]"
                >
                  <span>לקהילת הפייסבוק</span>
                  <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="sr-only"> (נפתח בחלון חדש)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </SectionBand>

      {/* Band 2: Live Field Updates (Sky-Slate Surface #eaf2f8) */}
      <SectionBand
        id="updates"
        surface="slate"
        ariaLabelledBy="updates-heading"
        className="scroll-mt-28"
      >
        <FadeInSection className="space-y-6">
          <SectionHeading
            id="updates-heading"
            title="מבזקי שטח ועדכונים חמים"
            subtitle="התראות מהיבשת, פתיחת מכירות לקרנבל 2027, ונהלי כניסה עדכניים לאתרים מרכזיים."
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
                    <span>{upd.dateLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-primary">
                      {upd.tag}
                    </span>
                  </div>
                  <h3 className="font-heading text-sm font-bold text-heading transition-colors group-hover:text-primary sm:text-base">
                    {upd.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {upd.summary}
                  </p>
                </div>

                <ChevronLeft
                  className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </FadeInSection>
      </SectionBand>

      {/* Band 3: General Backpacking Guides (Borderless PhotoCard Grid on White) */}
      <SectionBand
        id="guides"
        surface="white"
        ariaLabelledBy="guides-heading"
        className="scroll-mt-28"
      >
        <FadeInSection className="space-y-6">
          <SectionHeading
            id="guides-heading"
            title="מדריכים כלליים לתרמילאים"
            subtitle="מדריכים כלליים שיעזרו לכם לפני הטיסה ובדרך: ציוד, כסף, בטיחות וקרנבל."
          />

          <div className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-6">
            {communityGuides.map((guide) => {
              const guideImage = GUIDE_IMAGE_MAP[guide.id] ?? HERO_ANDES_IMAGE;
              return (
                <PhotoCard
                  key={guide.id}
                  href={guide.href}
                  image={guideImage}
                  title={guide.title}
                  subtitle={guide.subtitle}
                />
              );
            })}
          </div>
        </FadeInSection>
      </SectionBand>

      {/* Band 4: Field Warnings & Blacklist Advisories (Locked InfoCard Ladder on #eaf2f8) */}
      <SectionBand
        id="warnings"
        surface="slate"
        ariaLabelledBy="warnings-heading"
        className="scroll-mt-28"
      >
        <FadeInSection className="space-y-6">
          <SectionHeading
            id="warnings-heading"
            title="אזהרות ודיס-המלצות מהשטח"
            subtitle="דיווחים מאומתים של מטיילים מהשטח על ספקים, אטרקציות ומקומות שכדאי להימנע מהם או לנהוג בהם במשנה זהירות."
          />

          {criticalWarnings.length > 0 && (
            <div className="space-y-4">
              {criticalWarnings.map((warn) => (
                <InfoCard
                  key={warn.id}
                  tier="danger"
                  eyebrow="סכנת חיים · אזהרה קריטית"
                  location={formatWarningLocation(warn.countryNameHe, warn.city)}
                  title={formatWarningTitle(warn.title)}
                >
                  <p className="max-w-4xl">{renderBidiText(warn.details)}</p>
                </InfoCard>
              ))}
            </div>
          )}

          <WarningsListClient warnings={standardWarnings} />
        </FadeInSection>
      </SectionBand>

      {/* Band 5: About Muchiler & Contact (Open White Band above Dark Footer) */}
      <SectionBand
        id="contact"
        surface="white"
        ariaLabelledBy="contact-heading"
        className="scroll-mt-28"
      >
        <FadeInSection className="space-y-6">
          <SectionHeading
            id="contact-heading"
            title="אודות מוצ׳ילר וצור קשר"
          />

          <p className="max-w-3xl text-sm leading-relaxed text-foreground sm:text-base">
            מאז <Bdi>2011</Bdi> מוצ׳ילר מלווה מטיילים ישראלים ב-<Bdi>27</Bdi>{" "}
            מדינות בדרום ובמרכז אמריקה, עם מדריכים מהשטח ומעל <Bdi>800</Bdi>{" "}
            הנחות מוצ׳יקארד בדוקות. אנחנו לוקחים <Bdi>0%</Bdi> עמלה מבתי העסק,
            כך שכל ההנחה עוברת ישירות אליכם.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-nature px-4 text-sm font-bold text-nature-foreground transition hover:bg-nature-hover sm:min-h-10 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>ערוץ הוואטסאפ הרשמי</span>
              <span className="sr-only"> (נפתח בחלון חדש)</span>
            </a>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a
                href="https://www.facebook.com/groups/359722214216952/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1 text-sm font-bold text-primary hover:underline"
              >
                <span>קהילת הפייסבוק</span>
                <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="sr-only"> (נפתח בחלון חדש)</span>
              </a>

              <Link
                href="/muchicard"
                className="inline-flex min-h-10 items-center gap-1 text-sm font-bold text-primary hover:underline"
              >
                <span>אינדקס מוצ׳יקארד</span>
                <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>

              <Link
                href="/tools"
                className="inline-flex min-h-10 items-center gap-1 text-sm font-bold text-primary hover:underline"
              >
                <span>כל השירותים והקופונים</span>
                <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </FadeInSection>
      </SectionBand>
    </div>
  );
}
