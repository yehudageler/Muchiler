import type { Metadata } from "next";
import Link from "next/link";
import type * as React from "react";
import { ChevronLeft, MessageCircle } from "lucide-react";
import { getPartnerTools } from "@/lib/data";
import { getLiveCurrencyRates } from "@/lib/rates";
import { CouponCopyButton } from "@/components/home/CouponCopyButton";
import { CurrencyCalculator } from "@/components/home/CurrencyCalculator";
import { PartnerBrandMark } from "@/components/tools/PartnerBrandMark";
import { Bdi, FadeInSection } from "@/components/motion/MotionPrimitives";
import { SectionBand, SectionHeading } from "@/components/ui/section-band";
import { StickySectionTabs } from "@/components/ui/sticky-section-tabs";
import type { PartnerTool } from "@/types/muchiler";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "שירותים לדרך, קופונים ומחשבון מט״ח",
  description:
    "שירותי חובה וקודי הנחה למטיילים בדרום ומרכז אמריקה: לפני הטיסה (ביטוח, כרטיס Max 1%, FlyOut, eSIM, לוויין Magnus) ובשטח (MuchiBus, Booking, Entrada, רופא 24/7 ומחשבון מט״ח חי).",
  alternates: {
    canonical: "/tools",
  },
};

const CTA_LABELS: Record<string, string> = {
  "travel-insurance": "להצעת ביטוח ומחשבון Safe4You",
  "max-card": "להזמנת כרטיס Max מוצ׳ילר",
  flyout: "הפקת כרטיס FlyOut",
  esim: "להשוואת חבילות eSIM",
  magnus: "לפרטי הטבות מכשיר לווייני",
  muchibus: "להזמנת אוטובוס ב-MuchiBus",
  booking: "להזמנה ב-Booking",
  entrada: "לאטרקציות ב-Entrada",
  "doctor-insurance": "פנייה בוואטסאפ לרופא",
};

interface FlagshipCopyConfig {
  title: string;
  summary: React.ReactNode;
  note?: React.ReactNode;
}

const FLAGSHIP_COPY: Record<string, FlagshipCopyConfig> = {
  "travel-insurance": {
    title: "ביטוח נסיעות לתרמילאים",
    summary:
      "כיסוי לטרקים בגובה רב, ספורט אתגרי וחילוץ — עם סוכן אישי בוואטסאפ ומחשבון אונליין.",
    note: (
      <>
        שימו לב למגבלת <Bdi>180</Bdi> הימים של קופות החולים בטיול ארוך.
      </>
    ),
  },
  "max-card": {
    title: "כרטיס אשראי Max Muchiler",
    summary: (
      <>
        <Bdi>0 ₪</Bdi> דמי כרטיס לכל החיים, <Bdi>1%</Bdi> עמלת גיהוץ ומשיכה
        וטרקלין בנתב״ג. חיוב מיידי בחו״ל שלא תופס מסגרת בארץ.
      </>
    ),
    note: "אינו תלוי בהרשמה למוצ׳יקארד.",
  },
  muchibus: {
    title: "MuchiBus - אוטובוסים ומעבורות",
    summary: (
      <>
        הזמנת אוטובוסים במיטות <Bdi>180°</Bdi> ומעבורות אונליין בכל היבשת,
        עם תמיכה בוואטסאפ.
      </>
    ),
    note: (
      <>
        <Bdi>10%</Bdi> הנחה קבועה עם הקופון המצורף.
      </>
    ),
  },
  "doctor-insurance": {
    title: "רופא עד ההוסטל 24/7",
    summary:
      "רופא בדוק שמגיע ישירות לחדר בהוסטל — מוכר להחזר בביטוח הנסיעות.",
    note: (
      <>
        זמינות מיידית <Bdi>24/7</Bdi> בוואטסאפ.
      </>
    ),
  },
};

const ROW_TAGLINE_OVERRIDES: Record<string, React.ReactNode> = {
  esim: (
    <>
      <Bdi>TravelSim Muchiler</Bdi> (<Bdi>35GB</Bdi> לחודשיים +{" "}
      <Bdi>100</Bdi> דק׳ ב-<Bdi>65 ₪</Bdi> לחודש), לצד <Bdi>15%</Bdi> הנחה
      ב-<Bdi>Airalo</Bdi> ו-<Bdi>20%</Bdi> ב-<Bdi>eSimo</Bdi> ו-<Bdi>VOYE</Bdi>.
    </>
  ),
};

// Only real discounts, free member perks, or 24/7 urgency keep a colored pill
const HIGHLIGHT_BADGE_IDS = new Set([
  "muchibus",
  "flyout",
  "magnus",
  "doctor-insurance",
]);

function FlagshipToolCard({
  tool,
  tone = "primary",
}: {
  tool: PartnerTool;
  tone?: "primary" | "nature";
}) {
  const isExternal = tool.href.startsWith("http");
  const ctaLabel = CTA_LABELS[tool.id] ?? "לפרטים נוספים";
  const copy = FLAGSHIP_COPY[tool.id];
  const isNature = tone === "nature";
  const showBadge = HIGHLIGHT_BADGE_IDS.has(tool.id);

  return (
    <article
      id={tool.id}
      className="scroll-mt-28 flex flex-col justify-between gap-4 rounded-xl border border-card-edge bg-card p-4 sm:p-5 shadow-card"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <PartnerBrandMark
            toolId={tool.id}
            iconName={tool.iconName}
            tone={tone}
          />

          {showBadge && (
            <span
              className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold ${
                isNature
                  ? "border border-nature-soft-border bg-nature-soft text-nature-soft-foreground"
                  : "border border-accent-soft-border bg-accent-soft text-accent-soft-foreground"
              }`}
            >
              {tool.badge}
            </span>
          )}
        </div>

        <div className="space-y-1.5">
          <h3 className="font-heading text-base font-bold leading-snug text-heading sm:text-lg">
            {copy?.title ?? tool.name}
          </h3>
          <p className="text-sm leading-relaxed text-foreground/85">
            {copy?.summary ?? tool.tagline}
          </p>
          {copy?.note && (
            <p className="text-xs leading-relaxed text-muted-foreground">
              {copy.note}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 border-t border-border/70 pt-3.5">
        {isExternal ? (
          <a
            href={tool.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex w-full sm:w-auto min-h-11 sm:min-h-10 items-center justify-center gap-1.5 rounded-lg px-4 text-sm font-bold transition ${
              isNature
                ? "bg-nature text-nature-foreground hover:bg-nature-hover"
                : "bg-primary text-primary-foreground hover:bg-primary-hover"
            }`}
          >
            {isNature ? (
              <>
                <MessageCircle
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{ctaLabel}</span>
              </>
            ) : (
              <>
                <span>{ctaLabel}</span>
                <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              </>
            )}
            <span className="sr-only"> (נפתח בחלון חדש)</span>
          </a>
        ) : (
          <Link
            href={tool.href}
            className="inline-flex w-full sm:w-auto min-h-11 sm:min-h-10 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover"
          >
            <span>{ctaLabel}</span>
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        )}

        {tool.couponCode && <CouponCopyButton code={tool.couponCode} />}
      </div>
    </article>
  );
}

function AiryToolRow({ tool }: { tool: PartnerTool }) {
  const isExternal = tool.href.startsWith("http");
  const ctaLabel = CTA_LABELS[tool.id] ?? "לפרטים נוספים";
  const taglineContent = ROW_TAGLINE_OVERRIDES[tool.id] ?? tool.tagline;
  const showRowBadge = !tool.couponCode;

  return (
    <div
      id={tool.id}
      className="scroll-mt-28 flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-5"
    >
      <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-start sm:gap-5">
        <div className="sm:w-28 sm:shrink-0 sm:pt-0.5">
          <PartnerBrandMark toolId={tool.id} iconName={tool.iconName} />
        </div>
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-sm font-bold text-heading sm:text-base">
              {tool.name}
            </h3>
            {showRowBadge &&
              (HIGHLIGHT_BADGE_IDS.has(tool.id) ? (
                <span className="rounded-md border border-accent-soft-border bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-soft-foreground">
                  {tool.badge}
                </span>
              ) : (
                <span className="text-sm text-muted-foreground">
                  {tool.badge}
                </span>
              ))}
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {taglineContent}
          </p>
        </div>
      </div>

      <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto sm:shrink-0">
        {tool.couponCode && <CouponCopyButton code={tool.couponCode} />}
        {isExternal ? (
          <a
            href={tool.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 sm:flex-initial min-h-11 sm:min-h-10 items-center justify-center gap-1.5 rounded-lg border border-card-edge bg-card px-3.5 text-sm font-bold text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <span>{ctaLabel}</span>
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sr-only"> (נפתח בחלון חדש)</span>
          </a>
        ) : (
          <Link
            href={tool.href}
            className="inline-flex flex-1 sm:flex-initial min-h-11 sm:min-h-10 items-center justify-center gap-1.5 rounded-lg border border-card-edge bg-card px-3.5 text-sm font-bold text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <span>{ctaLabel}</span>
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}

export default async function ToolsPage() {
  const [tools, liveRates] = await Promise.all([
    getPartnerTools(),
    getLiveCurrencyRates(),
  ]);

  const toolById = new Map(tools.map((t) => [t.id, t]));

  const travelInsuranceTool: PartnerTool = {
    id: "travel-insurance",
    name: "ביטוח נסיעות לתרמילאים (Safe4You / פספורטקארד)",
    shortTitle: "ביטוח נסיעות",
    tagline:
      "ביטוח מותאם לטרקים בגובה רב, ספורט אתגרי וחילוץ, עם מענה אנושי של סוכן אישי בוואטסאפ ומחשבון אונליין.",
    badge: "סוכן אישי בוואטסאפ",
    href: "https://www.muchiler.co.il/insurance.html",
    iconName: "ShieldCheck",
    featuredOnHome: false,
    category: "safety",
  };

  const beforeFlightFlagship = [
    travelInsuranceTool,
    toolById.get("max-card"),
  ].filter((t): t is PartnerTool => Boolean(t));

  const beforeFlightRows = [
    toolById.get("flyout"),
    toolById.get("esim"),
    toolById.get("magnus"),
  ].filter((t): t is PartnerTool => Boolean(t));

  const doctorTool = toolById.get("doctor-insurance")
    ? {
        ...toolById.get("doctor-insurance")!,
        name: "רופא עד ההוסטל 24/7",
        tagline:
          "רופא בדוק שמגיע ישירות לחדר בהוסטל (מוכר להחזר בביטוח הנסיעות) עם מענה מהיר בוואטסאפ.",
      }
    : undefined;

  const muchibusTool = toolById.get("muchibus");

  const onTheRoadRows = [
    toolById.get("booking"),
    toolById.get("entrada"),
  ].filter((t): t is PartnerTool => Boolean(t));

  return (
    <div dir="rtl" lang="he" className="bg-background">
      {/* Compact Page Header Band */}
      <header className="bg-background pt-4 pb-3 sm:pt-8 sm:pb-4">
        <div className="mx-auto max-w-6xl space-y-1 px-4 sm:px-6">
          <h1 className="font-heading text-2xl font-extrabold leading-tight text-heading sm:text-4xl">
            שירותים לדרך
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            ביטוח, כרטיסים, אוטובוסים, קופונים ומחשבון מט״ח חי.
          </p>
        </div>
      </header>

      {/* Sticky ScrollSpy Underline Tab Bar */}
      <StickySectionTabs
        ariaLabel="ניווט מהיר בארגז הכלים"
        tabs={[
          { id: "before-flight", label: "לפני הטיסה" },
          { id: "on-the-road", label: "כבר בשטח" },
          { id: "currency-calculator", label: "מחשבון מט״ח" },
        ]}
      />

      {/* Band 1: Before Flight (Sky-Slate Surface #eaf2f8) */}
      <SectionBand
        id="before-flight"
        surface="slate"
        bordered={false}
        ariaLabelledBy="before-flight-heading"
        className="scroll-mt-28"
      >
        <div className="space-y-6">
          <SectionHeading
            id="before-flight-heading"
            title="לפני הטיסה"
            subtitle="ביטוח נסיעות, כרטיס אשראי 1% עמלה, כרטיס יציאה לצ׳ק-אין, eSIM ותקשורת לוויינית."
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {beforeFlightFlagship.map((tool) => (
              <FlagshipToolCard key={tool.id} tool={tool} />
            ))}
          </div>

          <div className="divide-y divide-border rounded-xl border border-card-edge bg-card px-4 shadow-card sm:px-5">
            {beforeFlightRows.map((tool) => (
              <AiryToolRow key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </SectionBand>

      {/* Band 2: On The Road (Crisp White Surface #ffffff) */}
      <SectionBand
        id="on-the-road"
        surface="white"
        ariaLabelledBy="on-the-road-heading"
        className="scroll-mt-28"
      >
        <FadeInSection className="space-y-6">
          <SectionHeading
            id="on-the-road-heading"
            title="כבר בשטח"
            subtitle="אוטובוסים, רופא עד ההוסטל 24/7, לינה, אטרקציות בעברית ומחשבון מט״ח בשער חי."
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {muchibusTool && (
              <FlagshipToolCard tool={muchibusTool} tone="primary" />
            )}
            {doctorTool && (
              <FlagshipToolCard tool={doctorTool} tone="nature" />
            )}
          </div>

          <div className="divide-y divide-card-edge rounded-xl border border-card-edge bg-surface/60 px-4 sm:px-5">
            {onTheRoadRows.map((tool) => (
              <AiryToolRow key={tool.id} tool={tool} />
            ))}
          </div>
        </FadeInSection>
      </SectionBand>

      {/* Band 3: Currency Calculator (Sky-Slate Surface #eaf2f8 above Dark Footer) */}
      <SectionBand
        id="currency-calculator"
        surface="slate"
        ariaLabel="מחשבון מט״ח"
        className="scroll-mt-28"
      >
        <FadeInSection>
          <CurrencyCalculator
            rates={liveRates.rates}
            isLive={liveRates.isLive}
            updatedLabel={liveRates.updatedLabel}
          />
        </FadeInSection>
      </SectionBand>
    </div>
  );
}
