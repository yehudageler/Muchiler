import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Bus,
  Check,
  Compass,
  CreditCard,
  ExternalLink,
  Flame,
  Info,
  MessageCircle,
  PhoneCall,
  PlaneTakeoff,
  Radio,
  ShieldCheck,
  Smartphone,
  Stethoscope,
} from "lucide-react";
import {
  getCountries,
  getHotUpdates,
  getPartnerTools,
} from "@/lib/data";
import { getLiveCurrencyRates } from "@/lib/rates";
import { CouponCopyButton } from "@/components/home/CouponCopyButton";
import { CurrencyCalculator } from "@/components/home/CurrencyCalculator";
import { Bdi, FadeInSection } from "@/components/motion/MotionPrimitives";
import type { PartnerTool } from "@/types/muchiler";

export const metadata: Metadata = {
  title: "כלים וקודי הנחה למטיילים בדרום אמריקה | מוצ׳ילר",
  description:
    "כל השירותים הרשמיים למטיילים בדרום ומרכז אמריקה: לפני הטיסה (ביטוח, Max 1%, FlyOut, eSIM, Magnus), בשטח (MuchiBus, Booking, Entrada, רופא 24/7, מחשבון מט״ח) וקהילות וואטסאפ.",
  alternates: {
    canonical: "/tools",
  },
};

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Bus,
  CreditCard,
  ShieldCheck,
  PlaneTakeoff,
  Smartphone,
  Building2,
  PhoneCall,
  Compass,
  Radio,
  Stethoscope,
  MessageCircle,
};

const CTA_LABELS: Record<string, string> = {
  "travel-insurance": "להצעת ביטוח לתרמילאים",
  "max-card": "להטבת 1% דרך מוצ׳יקארד",
  flyout: "הפקת כרטיס FlyOut",
  esim: "לפרטים והפעלה בוואטסאפ",
  magnus: "למימוש הטבת מוצ׳יקארד",
  muchibus: "להזמנת אוטובוס ב-MuchiBus",
  booking: "להזמנה ב-Booking",
  entrada: "לאטרקציות ב-Entrada",
  "doctor-insurance": "פנייה בוואטסאפ לרופא",
};

const FLAGSHIP_PERKS: Record<string, string[]> = {
  "travel-insurance": [
    "כיסוי טרקים בגובה רב ואיתור וחילוץ",
    "התאמה אישית למסלול דרך הרשמת מוצ׳יקארד",
  ],
  "max-card": [
    "1% עמלת המרת מט״ח בלבד בגיהוץ ומשיכה",
    "חיסכון של מאות שקלים לאורך הטיול הגדול",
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

function FlagshipToolCard({
  tool,
  tone = "primary",
}: {
  tool: PartnerTool;
  tone?: "primary" | "nature";
}) {
  const Icon = ICON_MAP[tool.iconName] ?? Compass;
  const isExternal = tool.href.startsWith("http");
  const ctaLabel = CTA_LABELS[tool.id] ?? "לפרטים נוספים";
  const perks = FLAGSHIP_PERKS[tool.id] ?? [];
  const isNature = tone === "nature";

  return (
    <article
      id={tool.id}
      className={`scroll-mt-28 flex flex-col justify-between gap-5 rounded-xl border p-5 sm:p-6 ${
        isNature
          ? "border-nature/25 bg-nature-soft/55"
          : "border-border bg-card"
      }`}
    >
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
              isNature
                ? "bg-nature text-nature-foreground"
                : "bg-primary-soft text-primary"
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>

          <span
            className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold ${
              isNature
                ? "bg-nature-soft text-nature-soft-foreground border border-nature/20"
                : "bg-accent-soft text-accent-soft-foreground"
            }`}
          >
            {tool.badge}
          </span>
        </div>

        <div className="space-y-1.5">
          <h3 className="font-heading text-base font-bold leading-snug text-foreground sm:text-lg">
            {tool.name}
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {tool.tagline}
          </p>
        </div>

        {perks.length > 0 && (
          <ul className="space-y-1.5 pt-0.5">
            {perks.map((perk) => (
              <li
                key={perk}
                className="flex items-start gap-2 text-xs font-medium text-foreground/90"
              >
                <Check
                  className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                    isNature ? "text-nature" : "text-primary"
                  }`}
                  aria-hidden="true"
                />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-border/80 pt-4">
        {isExternal ? (
          <a
            href={tool.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-lg px-4 text-xs font-bold transition ${
              isNature
                ? "bg-nature text-nature-foreground hover:bg-nature-hover"
                : "bg-primary text-primary-foreground hover:bg-primary-hover"
            }`}
          >
            {isNature && (
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{ctaLabel}</span>
            <ExternalLink
              className="h-3.5 w-3.5 rtl:-scale-x-100"
              aria-hidden="true"
            />
          </a>
        ) : (
          <Link
            href={tool.href}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-bold text-primary-foreground transition hover:bg-primary-hover"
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
    </article>
  );
}

function AiryToolRow({ tool }: { tool: PartnerTool }) {
  const Icon = ICON_MAP[tool.iconName] ?? Compass;
  const isExternal = tool.href.startsWith("http");
  const ctaLabel = CTA_LABELS[tool.id] ?? "לפרטים נוספים";

  return (
    <div
      id={tool.id}
      className="scroll-mt-28 flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-5"
    >
      <div className="flex min-w-0 items-start gap-3.5">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-sm font-bold text-foreground sm:text-base">
              {tool.name}
            </h3>
            <span className="rounded-md bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-soft-foreground">
              {tool.badge}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {tool.tagline}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
        {tool.couponCode && <CouponCopyButton code={tool.couponCode} />}
        {isExternal ? (
          <a
            href={tool.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-card px-3.5 text-xs font-bold text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <span>{ctaLabel}</span>
            <ExternalLink
              className="h-3.5 w-3.5 rtl:-scale-x-100"
              aria-hidden="true"
            />
          </a>
        ) : (
          <Link
            href={tool.href}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-card px-3.5 text-xs font-bold text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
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
  const [tools, countries, liveRates, hotUpdates] = await Promise.all([
    getPartnerTools(),
    getCountries(),
    getLiveCurrencyRates(),
    getHotUpdates(),
  ]);

  const toolById = new Map(tools.map((t) => [t.id, t]));

  const travelInsuranceTool: PartnerTool = {
    id: "travel-insurance",
    name: "ביטוח נסיעות והצעות מיוחדות לתרמילאים",
    shortTitle: "ביטוח נסיעות",
    tagline:
      "ביטוח רפואי מקיף הכולל כיסוי טרקים בגובה רב, ספורט אתגרי ואיתור וחילוץ ביבשת.",
    badge: "התאמה למסלול שלך",
    href: "/muchicard?join=1",
    iconName: "ShieldCheck",
    featuredOnHome: false,
    category: "safety",
  };

  const whatsappChannel = toolById.get("whatsapp-hub");

  const resolveToolHref = (tool: PartnerTool): string => {
    if (tool.id === "max-card" || tool.id === "magnus") {
      return "/muchicard?join=1";
    }
    if (tool.id === "esim") {
      return whatsappChannel?.href ?? "/tools#whatsapp";
    }
    return tool.href;
  };

  const beforeFlightFlagship = [
    travelInsuranceTool,
    toolById.get("max-card"),
  ]
    .filter((t): t is PartnerTool => Boolean(t))
    .map((t) => ({ ...t, href: resolveToolHref(t) }));

  const beforeFlightRows = [
    toolById.get("flyout"),
    toolById.get("esim"),
    toolById.get("magnus"),
  ]
    .filter((t): t is PartnerTool => Boolean(t))
    .map((t) => ({ ...t, href: resolveToolHref(t) }));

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
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary-soft-foreground">
              ארגז הכלים של מוצ׳ילר
            </span>
            <span className="rounded-md bg-nature-soft px-2.5 py-1 text-xs font-semibold text-nature-soft-foreground">
              מעודכן ל-<Bdi>2026–2027</Bdi>
            </span>
          </div>
          <h1 className="font-heading text-2xl font-extrabold leading-tight text-foreground sm:text-4xl">
            כלים, שירותים וקהילות למטיילים ביבשת
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            כל מה שצריך מסודר לפי שלבי הטיול — מההכנות לפני הטיסה, דרך התנהלות
            חכמה בשטח ועד לקהילות הוואטסאפ ומבזקי האמת.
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
              className="inline-flex shrink-0 items-center rounded-lg border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:border-primary/50 hover:bg-primary-soft/60 hover:text-primary-soft-foreground sm:text-sm"
            >
              לפני הטיסה
            </a>
            <a
              href="#on-the-road"
              className="inline-flex shrink-0 items-center rounded-lg border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:border-primary/50 hover:bg-primary-soft/60 hover:text-primary-soft-foreground sm:text-sm"
            >
              כבר בשטח
            </a>
            <a
              href="#currency-calculator"
              className="hidden sm:inline-flex shrink-0 items-center rounded-lg border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:border-primary/50 hover:bg-primary-soft/60 hover:text-primary-soft-foreground sm:text-sm"
            >
              מחשבון מט״ח
            </a>
            <a
              href="#community"
              className="inline-flex shrink-0 items-center rounded-lg border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:border-nature/50 hover:bg-nature-soft hover:text-nature-soft-foreground sm:text-sm"
            >
              קהילה ומידע
            </a>
          </nav>
        </div>
      </div>

      {/* Band 1: Before Flight (Full-Bleed White) */}
      <section
        id="before-flight"
        aria-labelledby="before-flight-heading"
        className="scroll-mt-28 bg-background py-10 sm:py-14"
      >
        <FadeInSection className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
          <div className="space-y-1">
            <h2
              id="before-flight-heading"
              className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl"
            >
              לפני הטיסה
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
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

          {/* Remaining Tools as Airy Divided Rows */}
          <div className="divide-y divide-border border-y border-border">
            {beforeFlightRows.map((tool) => (
              <AiryToolRow key={tool.id} tool={tool} />
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* Band 2: On The Road (Full-Bleed Warm Stone — zero box-inside-box) */}
      <section
        id="on-the-road"
        aria-labelledby="on-the-road-heading"
        className="scroll-mt-28 border-y border-border bg-muted py-10 sm:py-14"
      >
        <FadeInSection className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
          <div className="space-y-1">
            <h2
              id="on-the-road-heading"
              className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl"
            >
              כבר בשטח
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              אוטובוסים, רופא עד ההוסטל <Bdi>24/7</Bdi>, לינה, אטרקציות בעברית
              ומחשבון מט״ח בשער חי.
            </p>
          </div>

          {/* 2 Flagship Cards: MuchiBus + Doctor 24/7 (Nature WhatsApp Accent) */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {muchibusTool && (
              <FlagshipToolCard tool={muchibusTool} tone="primary" />
            )}
            {doctorTool && (
              <FlagshipToolCard tool={doctorTool} tone="nature" />
            )}
          </div>

          {/* Booking & Entrada as Airy Divided Rows directly on Warm Stone */}
          <div className="divide-y divide-border border-y border-border">
            {onTheRoadRows.map((tool) => (
              <AiryToolRow key={tool.id} tool={tool} />
            ))}
          </div>

          {/* Live Wise-style Currency Calculator */}
          <div id="currency-calculator" className="scroll-mt-28 pt-2">
            <CurrencyCalculator
              rates={liveRates.rates}
              isLive={liveRates.isLive}
              updatedLabel={liveRates.updatedLabel}
            />
          </div>
        </FadeInSection>
      </section>

      {/* Band 3: Community & Info (Full-Bleed White) */}
      <section
        id="community"
        aria-labelledby="community-heading"
        className="scroll-mt-28 bg-background py-10 sm:py-14"
      >
        <FadeInSection className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          <div className="space-y-1">
            <h2
              id="community-heading"
              className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl"
            >
              קהילה ומידע
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              ערוץ העדכונים הרשמי, קבוצות הוואטסאפ לפי מדינות, מבזקי שטח וצור
              קשר.
            </p>
          </div>

          {/* WhatsApp Groups & Official Channel Anchor */}
          <div id="whatsapp" className="scroll-mt-28 space-y-6">
            {/* Full-Width Official WhatsApp Updates Banner */}
            {whatsappChannel && (
              <div className="flex flex-col gap-4 rounded-xl border border-nature/25 bg-nature-soft p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="flex items-start gap-3.5 min-w-0">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-nature text-nature-foreground">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 space-y-1">
                    <h3 className="font-heading text-base font-bold text-foreground sm:text-lg">
                      ערוץ העדכונים הרשמי של מוצ׳ילר בוואטסאפ
                    </h3>
                    <p className="text-xs leading-relaxed text-nature-soft-foreground sm:text-sm">
                      התראות מזג אוויר, שינויים במעברי גבול, אזהרות בטיחות ועדכוני
                      קרנבל בזמן אמת — בלי רעש.
                    </p>
                  </div>
                </div>

                <a
                  href={whatsappChannel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-nature px-4 text-xs font-bold text-nature-foreground transition hover:bg-nature-hover"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>הצטרפות לערוץ הרשמי</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>
              </div>
            )}

            {/* 6 Country WhatsApp Communities — Clean Clickable Tiles */}
            <div className="space-y-3">
              <h3 className="font-heading text-base font-bold text-foreground sm:text-lg">
                קבוצות וואטסאפ לפי מדינות
              </h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {countries.map((c) => (
                  <a
                    key={c.slug}
                    href={c.whatsappGroupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3.5 transition hover:border-nature/45 hover:bg-nature-soft/35"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-nature-soft text-nature">
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-foreground group-hover:text-nature transition-colors">
                          קהילת {c.nameHe}
                        </div>
                        <div className="truncate text-xs text-muted-foreground">
                          {c.highlights[0]}
                        </div>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-nature">
                      <span>הצטרפות</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Field Updates & Contact Block */}
          <div className="grid grid-cols-1 gap-6 pt-2 lg:grid-cols-12">
            <div id="updates" className="scroll-mt-28 space-y-3 lg:col-span-8">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-vip-gold" aria-hidden="true" />
                <h3 className="font-heading text-base font-bold text-foreground sm:text-lg">
                  מבזקי שטח ועדכונים חמים
                </h3>
              </div>

              <div className="divide-y divide-border border-y border-border">
                {hotUpdates.map((upd) => (
                  <Link
                    key={upd.id}
                    href={upd.href}
                    className="group flex items-start justify-between gap-3 py-3.5 hover:bg-muted/50 transition px-1"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span
                          className={`rounded-md px-2 py-0.5 font-semibold ${
                            upd.tag === "חירום ובטיחות"
                              ? "bg-danger-soft text-danger-foreground"
                              : "bg-muted text-foreground"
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
                      <div className="text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                        {upd.title}
                      </div>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {upd.summary}
                      </p>
                    </div>
                    <ArrowRight
                      className="mt-1 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>

            <div
              id="contact"
              className="scroll-mt-28 flex flex-col justify-between space-y-5 rounded-xl border border-border bg-muted p-5 lg:col-span-4"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Info className="h-4 w-4 text-primary" aria-hidden="true" />
                  <h3 className="font-heading text-base font-bold text-foreground">
                    מידע כללי וצור קשר
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  צריכים עזרה דחופה בשטח, דיווח על עסק או שיתוף פעולה? צוות
                  מוצ׳ילר זמין עבורכם בוואטסאפ ובקבוצות הפייסבוק של היבשת.
                </p>
              </div>

              <div className="space-y-2">
                <a
                  href="https://www.facebook.com/muchiler.co.il"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-4 text-xs font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
                >
                  <span>קהילת הפייסבוק של מוצ׳ילר</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>
                <Link
                  href="/muchicard"
                  className="flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-bold text-primary-foreground transition hover:bg-primary-hover"
                >
                  <span>לאינדקס הטבות מוצ׳יקארד</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
