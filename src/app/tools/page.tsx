import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Bus,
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
  getCurrencyRates,
  getHotUpdates,
  getPartnerTools,
} from "@/lib/data";
import { CouponCopyButton } from "@/components/home/CouponCopyButton";
import { CurrencyCalculator } from "@/components/home/CurrencyCalculator";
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

function ToolRow({ tool }: { tool: PartnerTool }) {
  const Icon = ICON_MAP[tool.iconName] ?? Compass;
  const isExternal = tool.href.startsWith("http");

  return (
    <div
      id={tool.id}
      className="scroll-mt-24 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5"
    >
      <div className="flex min-w-0 items-start gap-3">
        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-bold text-foreground sm:text-base">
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

      <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
        {tool.couponCode && <CouponCopyButton code={tool.couponCode} />}
        {isExternal ? (
          <a
            href={tool.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-bold text-primary-foreground transition hover:bg-primary-hover"
          >
            <span>פתיחת השירות</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : (
          <Link
            href={tool.href}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-bold text-primary-foreground transition hover:bg-primary-hover"
          >
            <span>לפרטים</span>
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
  const [tools, countries, currencyRates, hotUpdates] = await Promise.all([
    getPartnerTools(),
    getCountries(),
    getCurrencyRates(),
    getHotUpdates(),
  ]);

  const toolById = new Map(tools.map((t) => [t.id, t]));

  const beforeFlightTools: PartnerTool[] = [
    {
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
    },
    toolById.get("max-card"),
    toolById.get("flyout"),
    toolById.get("esim"),
    toolById.get("magnus"),
  ].filter((t): t is PartnerTool => Boolean(t));

  const onTheRoadTools: PartnerTool[] = [
    toolById.get("muchibus"),
    toolById.get("booking"),
    toolById.get("entrada"),
    toolById.get("doctor-insurance")
      ? {
          ...toolById.get("doctor-insurance")!,
          name: "רופא עד ההוסטל 24/7",
          tagline:
            "רופא בדוק שמגיע ישירות לחדר בהוסטל (מוכר להחזר בביטוח הנסיעות) עם מענה מהיר בוואטסאפ.",
        }
      : undefined,
  ].filter((t): t is PartnerTool => Boolean(t));

  const whatsappChannel = toolById.get("whatsapp-hub");

  return (
    <div
      dir="rtl"
      lang="he"
      className="mx-auto max-w-6xl space-y-10 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
    >
      {/* Page Header + Anchor Quick Jump */}
      <header className="space-y-4 border-b border-border pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary-soft-foreground">
            ארגז הכלים של מוצ׳ילר
          </span>
          <span className="rounded-md bg-nature-soft px-2.5 py-1 text-xs font-semibold text-nature-soft-foreground">
            מעודכן ל-2026–2027
          </span>
        </div>
        <h1 className="text-2xl font-extrabold leading-tight text-foreground sm:text-4xl">
          כלים, שירותים וקהילות למטיילים ביבשת
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          כל מה שצריך מסודר לפי שלבי הטיול — מההכנות לפני הטיסה, דרך התנהלות
          חכמה בשטח ועד לקהילות הוואטסאפ ומבזקי האמת.
        </p>

        <nav
          aria-label="ניווט מהיר בארגז הכלים"
          className="flex flex-wrap gap-2 pt-1"
        >
          <a
            href="#before-flight"
            className="inline-flex items-center rounded-lg bg-muted px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-primary-soft hover:text-primary-soft-foreground"
          >
            לפני הטיסה
          </a>
          <a
            href="#on-the-road"
            className="inline-flex items-center rounded-lg bg-muted px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-primary-soft hover:text-primary-soft-foreground"
          >
            כבר בשטח
          </a>
          <a
            href="#community"
            className="inline-flex items-center rounded-lg bg-muted px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-primary-soft hover:text-primary-soft-foreground"
          >
            קהילה ומידע
          </a>
        </nav>
      </header>

      {/* Pillar 1: Before Flight */}
      <section
        id="before-flight"
        aria-labelledby="before-flight-heading"
        className="scroll-mt-24 space-y-4"
      >
        <div className="space-y-1">
          <h2
            id="before-flight-heading"
            className="text-xl font-bold leading-snug text-foreground sm:text-2xl"
          >
            לפני הטיסה
          </h2>
          <p className="text-xs text-muted-foreground sm:text-sm">
            ביטוח נסיעות, כרטיס אשראי 1% עמלה, כרטיס יציאה לצ׳ק-אין, eSIM
            ותקשורת לוויינית.
          </p>
        </div>

        <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {beforeFlightTools.map((tool) => (
            <ToolRow key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Pillar 2: On The Road (Warm Stone Band) */}
      <section
        id="on-the-road"
        aria-labelledby="on-the-road-heading"
        className="scroll-mt-24 space-y-5 rounded-xl border border-border bg-muted p-4 sm:p-6"
      >
        <div className="space-y-1">
          <h2
            id="on-the-road-heading"
            className="text-xl font-bold leading-snug text-foreground sm:text-2xl"
          >
            כבר בשטח
          </h2>
          <p className="text-xs text-muted-foreground sm:text-sm">
            אוטובוסים, לינה, אטרקציות בעברית, רופא עד ההוסטל 24/7 ומחשבון מט״ח
            מהיר.
          </p>
        </div>

        <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {onTheRoadTools.map((tool) => (
            <ToolRow key={tool.id} tool={tool} />
          ))}
        </div>

        <div id="currency-calculator" className="scroll-mt-24">
          <CurrencyCalculator rates={currencyRates} />
        </div>
      </section>

      {/* Pillar 3: Community & Info */}
      <section
        id="community"
        aria-labelledby="community-heading"
        className="scroll-mt-24 space-y-6 border-t border-border pt-8"
      >
        <div className="space-y-1">
          <h2
            id="community-heading"
            className="text-xl font-bold leading-snug text-foreground sm:text-2xl"
          >
            קהילה ומידע
          </h2>
          <p className="text-xs text-muted-foreground sm:text-sm">
            קבוצות וואטסאפ ופייסבוק לפי מדינות, מבזקי שטח עדכניים ומידע כללי.
          </p>
        </div>

        {/* WhatsApp Groups by Country */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-foreground sm:text-lg">
              קבוצות וואטסאפ ופייסבוק לפי מדינות
            </h3>
            {whatsappChannel && (
              <a
                href={whatsappChannel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-nature px-3.5 py-2 text-xs font-bold text-nature-foreground transition hover:bg-nature-hover"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ערוץ העדכונים הרשמי בוואטסאפ</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {countries.map((c) => (
              <div
                key={c.slug}
                className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-foreground">
                    קהילת {c.nameHe}
                  </div>
                  <div className="truncate text-xs text-muted-foreground">
                    שותפים · התראות · המלצות לינה
                  </div>
                </div>

                <a
                  href={c.whatsappGroupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-nature px-3 text-xs font-bold text-nature-foreground transition hover:bg-nature-hover"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>הצטרפות</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Field Updates & General Info / Contact */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="space-y-3 rounded-xl border border-border bg-card p-5 lg:col-span-2">
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-vip-gold" aria-hidden="true" />
              <h3 className="text-base font-bold text-foreground">
                מבזקי שטח ועדכונים חמים
              </h3>
            </div>
            <div className="divide-y divide-border">
              {hotUpdates.map((upd) => (
                <Link
                  key={upd.id}
                  href={upd.href}
                  className="group block py-3 first:pt-1 last:pb-0"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="rounded-md bg-muted px-2 py-0.5 font-medium text-foreground">
                      {upd.countryNameHe}
                    </span>
                    <span>{upd.dateLabel}</span>
                    <span>·</span>
                    <span className="font-semibold text-primary">{upd.tag}</span>
                  </div>
                  <div className="mt-1 text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                    {upd.title}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {upd.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-4 rounded-xl border border-border bg-card p-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4 text-primary" aria-hidden="true" />
                <h3 className="text-base font-bold text-foreground">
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
                className="flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-4 text-xs font-semibold text-foreground transition hover:bg-muted"
              >
                <span>קהילת הפייסבוק של מוצ׳ילר</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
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
      </section>
    </div>
  );
}
