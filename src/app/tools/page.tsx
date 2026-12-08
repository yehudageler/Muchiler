import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getPartnerTools } from "@/lib/data";
import { getLiveCurrencyRates } from "@/lib/rates";
import { CouponCopyButton } from "@/components/home/CouponCopyButton";
import { CurrencyCalculator } from "@/components/home/CurrencyCalculator";
import { PartnerBrandMark } from "@/components/tools/PartnerBrandMark";
import { Bdi, FadeInSection } from "@/components/motion/MotionPrimitives";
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

const FLAGSHIP_PERKS: Record<string, string[]> = {
  "travel-insurance": [
    "זהירות ממגבלת 180 הימים של קופות החולים בטיול ארוך",
    "סוכן אישי זמין בוואטסאפ (הפניקס, מגדל, הראל, כלל ופספורטקארד)",
  ],
  "max-card": [
    "0 ₪ דמי כרטיס לכל החיים · אינו קשור להרשמה למוצ׳יקארד",
    "חיוב מיידי בחו״ל שלא תופס מסגרת אשראי בישראל + 1% עמלה",
  ],
  muchibus: [
    "הזמנת אוטובוסים במיטות 180° ומעבורות אונליין",
    "10% הנחה קבועה עם הקופון ותמיכה בוואטסאפ",
  ],
  "doctor-insurance": [
    "רופא בדוק שמגיע ישירות לחדר בהוסטל",
    "מוכר להחזר בביטוח הנסיעות · זמינות מיידית",
  ],
};

const isLegacyMuchilerUrl = (href: string) => href.includes("muchiler.co.il");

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
  const isLegacyMuchiler = isLegacyMuchilerUrl(tool.href);
  const ctaLabel = CTA_LABELS[tool.id] ?? "לפרטים נוספים";
  const perks = FLAGSHIP_PERKS[tool.id] ?? [];
  const isNature = tone === "nature";
  const showBadge = HIGHLIGHT_BADGE_IDS.has(tool.id);

  return (
    <article
      id={tool.id}
      className="scroll-mt-28 flex flex-col justify-between overflow-hidden rounded-xl border border-card-edge bg-card shadow-card"
    >
      {/* Structured Top Header Bar */}
      <div className="flex items-center justify-between gap-3 border-b border-card-edge/70 bg-surface/55 px-4 py-3 sm:px-5">
        <PartnerBrandMark
          toolId={tool.id}
          iconName={tool.iconName}
          tone={tone}
        />

        {showBadge && (
          <span
            className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold ${
              isNature
                ? "border border-nature/20 bg-nature-soft text-nature-soft-foreground"
                : "bg-accent-soft text-accent-soft-foreground"
            }`}
          >
            {tool.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 px-4 py-4 sm:px-5">
        <div className="space-y-3">
          <div className="space-y-1.5">
            <h3 className="font-heading text-base font-bold leading-snug text-foreground sm:text-lg">
              {tool.name}
            </h3>
            <p className="text-sm leading-relaxed text-foreground/90">
              {tool.tagline}
            </p>
          </div>

          {perks.length > 0 && (
            <ul className="space-y-1.5 border-s-2 border-card-edge ps-3 text-sm text-foreground/85">
              {perks.map((perk) => (
                <li key={perk} className="leading-relaxed">
                  {perk}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-2.5 border-t border-card-edge/70 pt-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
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
                    <ArrowRight
                      className="h-3.5 w-3.5 rtl:rotate-180"
                      aria-hidden="true"
                    />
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
                <ArrowRight
                  className="h-3.5 w-3.5 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
            )}

            {tool.couponCode && <CouponCopyButton code={tool.couponCode} />}
          </div>

          {isLegacyMuchiler && (
            <p className="text-xs text-muted-foreground">
              קישור חיצוני לאתר הקיים (<Bdi>muchiler.co.il</Bdi>) · העמוד המלא יעבור מיגרציה בשלב א׳
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

function AiryToolRow({ tool }: { tool: PartnerTool }) {
  const isExternal = tool.href.startsWith("http");
  const ctaLabel = CTA_LABELS[tool.id] ?? "לפרטים נוספים";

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
            <h3 className="font-heading text-sm font-bold text-foreground sm:text-base">
              {tool.name}
            </h3>
            {HIGHLIGHT_BADGE_IDS.has(tool.id) ? (
              <span className="rounded-md bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-soft-foreground">
                {tool.badge}
              </span>
            ) : (
              <span className="text-sm text-muted-foreground">
                {tool.badge}
              </span>
            )}
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {tool.tagline}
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
            className="inline-flex flex-1 sm:flex-initial min-h-11 sm:min-h-10 items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-card px-3.5 text-sm font-bold text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <span>{ctaLabel}</span>
            <ArrowRight
              className="h-3.5 w-3.5 rtl:rotate-180"
              aria-hidden="true"
            />
            <span className="sr-only"> (נפתח בחלון חדש)</span>
          </a>
        ) : (
          <Link
            href={tool.href}
            className="inline-flex flex-1 sm:flex-initial min-h-11 sm:min-h-10 items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-card px-3.5 text-sm font-bold text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <span>{ctaLabel}</span>
            <ArrowRight
              className="h-3.5 w-3.5 rtl:rotate-180"
              aria-hidden="true"
            />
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
      {/* Page Header Band */}
      <header className="bg-background pt-6 pb-5 sm:pt-9 sm:pb-6">
        <div className="mx-auto max-w-6xl space-y-3 px-4 sm:px-6">
          <h1 className="font-heading text-2xl font-extrabold leading-tight text-foreground sm:text-4xl">
            שירותים לדרך, קופונים ומחשבון מט״ח
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            כל מה שצריך לטיול מעודכן ל-<Bdi>2026-2027</Bdi>: הכנות לפני הטיסה,
            הזמנות והנחות כבר בשטח ומחשבון שערי חליפין חי ליבשת.
          </p>
        </div>
      </header>

      {/* Sticky Top Anchor Bar */}
      <div className="sticky top-14 sm:top-16 z-30 border-y border-border bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-2.5 sm:px-6">
          <nav
            aria-label="ניווט מהיר בארגז הכלים"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-fade-end scroll-fade-end-mobile-only"
          >
            <a
              href="#before-flight"
              className="inline-flex min-h-10 shrink-0 items-center rounded-lg border border-border bg-card px-3.5 py-1.5 text-sm font-semibold text-foreground transition hover:border-primary/50 hover:bg-primary-soft/60 hover:text-primary-soft-foreground"
            >
              לפני הטיסה
            </a>
            <a
              href="#on-the-road"
              className="inline-flex min-h-10 shrink-0 items-center rounded-lg border border-border bg-card px-3.5 py-1.5 text-sm font-semibold text-foreground transition hover:border-primary/50 hover:bg-primary-soft/60 hover:text-primary-soft-foreground"
            >
              כבר בשטח
            </a>
            <a
              href="#currency-calculator"
              className="inline-flex min-h-10 shrink-0 items-center rounded-lg border border-border bg-card px-3.5 py-1.5 text-sm font-semibold text-foreground transition hover:border-primary/50 hover:bg-primary-soft/60 hover:text-primary-soft-foreground"
            >
              מחשבון מט״ח
            </a>
          </nav>
        </div>
      </div>

      {/* Band 1: Before Flight (Cool Slate Surface) */}
      <section
        id="before-flight"
        aria-labelledby="before-flight-heading"
        className="scroll-mt-28 border-b border-border bg-surface py-10 sm:py-14"
      >
        <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
          <div className="space-y-1">
            <h2
              id="before-flight-heading"
              className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl"
            >
              לפני הטיסה
            </h2>
            <p className="text-sm text-muted-foreground">
              ביטוח נסיעות, כרטיס אשראי <Bdi>1%</Bdi> עמלה, כרטיס יציאה
              לצ׳ק-אין, <Bdi>eSIM</Bdi> ותקשורת לוויינית.
            </p>
          </div>

          {/* 2 Flagship Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {beforeFlightFlagship.map((tool) => (
              <FlagshipToolCard key={tool.id} tool={tool} />
            ))}
          </div>

          {/* Remaining Tools as Divided Rows in Crisp White Container */}
          <div className="divide-y divide-border rounded-xl border border-card-edge bg-card px-4 shadow-card sm:px-5">
            {beforeFlightRows.map((tool) => (
              <AiryToolRow key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* Band 2: On The Road (Cool Slate Surface) */}
      <section
        id="on-the-road"
        aria-labelledby="on-the-road-heading"
        className="scroll-mt-28 border-b border-border bg-surface py-10 sm:py-14"
      >
        <FadeInSection className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
          <div className="space-y-1">
            <h2
              id="on-the-road-heading"
              className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl"
            >
              כבר בשטח
            </h2>
            <p className="text-sm text-muted-foreground">
              אוטובוסים, רופא עד ההוסטל <Bdi>24/7</Bdi>, לינה, אטרקציות בעברית
              ומחשבון מט״ח בשער חי.
            </p>
          </div>

          {/* 2 Flagship Cards: MuchiBus + Doctor 24/7 */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {muchibusTool && (
              <FlagshipToolCard tool={muchibusTool} tone="primary" />
            )}
            {doctorTool && (
              <FlagshipToolCard tool={doctorTool} tone="nature" />
            )}
          </div>

          {/* Booking & Entrada as Divided Rows in Crisp White Container */}
          <div className="divide-y divide-border rounded-xl border border-card-edge bg-card px-4 shadow-card sm:px-5">
            {onTheRoadRows.map((tool) => (
              <AiryToolRow key={tool.id} tool={tool} />
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* Band 3: Currency Calculator (Clean White Band above Dark Footer) */}
      <section
        id="currency-calculator"
        aria-label="מחשבון מט״ח"
        className="scroll-mt-28 bg-background py-10 sm:py-14"
      >
        <FadeInSection className="mx-auto max-w-6xl px-4 sm:px-6">
          <CurrencyCalculator
            rates={liveRates.rates}
            isLive={liveRates.isLive}
            updatedLabel={liveRates.updatedLabel}
          />
        </FadeInSection>
      </section>
    </div>
  );
}
