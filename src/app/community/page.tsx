import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Coins,
  CreditCard,
  ExternalLink,
  Flame,
  Info,
  MapPin,
  MessageCircle,
  PlaneTakeoff,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import {
  getCommunityGuides,
  getHotUpdates,
  getPartnerTools,
  getSafetyWarnings,
} from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import { Bdi, FadeInSection } from "@/components/motion/MotionPrimitives";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "קבוצות וואטסאפ, עדכוני שטח ומדריכים",
  description:
    "ערוץ העדכונים הרשמי של מוצ׳ילר בוואטסאפ, קהילת הפייסבוק, מבזקי שטח בזמן אמת, אזהרות ודיס-המלצות מהשטח ומדריכים כלליים לתכנון הטיול בדרום ומרכז אמריקה.",
  alternates: {
    canonical: "/community",
  },
};

const GUIDE_ICON_MAP: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  PlaneTakeoff,
  Sparkles,
  Coins,
  ShieldCheck,
};

const ACTIVE_COUNTRY_LINKS = [
  { slug: "peru", nameHe: "פרו" },
  { slug: "brazil", nameHe: "ברזיל" },
  { slug: "argentina", nameHe: "ארגנטינה" },
  { slug: "colombia", nameHe: "קולומביה" },
  { slug: "mexico", nameHe: "מקסיקו" },
] as const;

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

      {/* Page Header Band */}
      <header className="bg-background pt-6 pb-5 sm:pt-9 sm:pb-6">
        <div className="mx-auto max-w-6xl space-y-3 px-4 sm:px-6">
          <h1 className="font-heading text-2xl font-extrabold leading-tight text-foreground sm:text-4xl">
            קבוצות, עדכוני שטח ומדריכים
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            קהילת המטיילים של מוצ׳ילר לעונת <Bdi>2026–2027</Bdi>: ערוץ העדכונים
            הרשמי בוואטסאפ, קהילת הפייסבוק, מבזקי אמת מהיבשת ומדריכי ההכנה
            המרכזיים.
          </p>
        </div>
      </header>

      {/* Sticky Top Anchor Bar */}
      <div className="sticky top-14 sm:top-16 z-30 border-y border-border bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-2.5 sm:px-6">
          <nav
            aria-label="ניווט מהיר בקהילה ובמדריכים"
            className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar scroll-fade-end scroll-fade-end-mobile-only pe-6 lg:pe-0"
          >
            <a
              href="#whatsapp"
              className="inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-lg border border-border bg-card px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-foreground transition hover:border-nature/50 hover:bg-nature-soft hover:text-nature-soft-foreground"
            >
              וואטסאפ ופייסבוק
            </a>
            <a
              href="#updates"
              className="inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-lg border border-border bg-card px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-foreground transition hover:border-primary/50 hover:bg-primary-soft/60 hover:text-primary-soft-foreground"
            >
              מבזקי שטח
            </a>
            <a
              href="#warnings"
              className="inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-lg border border-border bg-card px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-foreground transition hover:border-primary/50 hover:bg-primary-soft/60 hover:text-primary-soft-foreground"
            >
              אזהרות מהשטח
            </a>
            <a
              href="#guides"
              className="inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-lg border border-border bg-card px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-foreground transition hover:border-primary/50 hover:bg-primary-soft/60 hover:text-primary-soft-foreground"
            >
              מדריכים
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-lg border border-border bg-card px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-foreground transition hover:border-primary/50 hover:bg-primary-soft/60 hover:text-primary-soft-foreground"
            >
              צור קשר
            </a>
          </nav>
        </div>
      </div>

      {/* Band 1: WhatsApp & Facebook Community (Full-Bleed White) */}
      <section
        id="whatsapp"
        aria-labelledby="whatsapp-heading"
        className="scroll-mt-28 bg-background py-10 sm:py-14"
      >
        <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
          <div className="space-y-1">
            <h2
              id="whatsapp-heading"
              className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl"
            >
              ערוצי הקהילה הרשמיים
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              חיבור ישיר למטיילים שכבר בשטח, התראות בטיחות ועדכונים שוטפים מכל
              רחבי אמריקה הלטינית.
            </p>
          </div>

          {/* Official WhatsApp Updates Channel Banner */}
          <div className="flex flex-col gap-4 rounded-xl border border-nature/25 bg-nature-soft p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex min-w-0 items-start gap-3.5">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-nature text-nature-foreground">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading text-base font-bold text-foreground sm:text-lg">
                    ערוץ העדכונים הרשמי של מוצ׳ילר בוואטסאפ
                  </h3>
                  <span className="rounded-md border border-nature/20 bg-card px-2 py-0.5 text-xs font-semibold text-nature-soft-foreground">
                    קהילה חיה <Bdi>24/7</Bdi>
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-nature-soft-foreground sm:text-sm">
                  התראות מזג אוויר, שינויים במעברי גבול, אזהרות בטיחות ועדכוני
                  קרנבל בזמן אמת — בלי רעש ובלי ספאם.
                </p>
              </div>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto min-h-11 sm:min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-nature px-4 text-sm font-bold text-nature-foreground transition hover:bg-nature-hover"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>הצטרפות לערוץ הרשמי</span>
              <ExternalLink
                className="h-3.5 w-3.5 rtl:-scale-x-100"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Facebook Community Companion Card + Active Country Guides Strip */}
          <div className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 space-y-1">
                  <h3 className="font-heading text-base font-bold text-foreground sm:text-lg">
                    קהילת הפייסבוק של מוצ׳ילר
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    התייעצות עם מטיילים וותיקים, מציאת שותפים לטרקים ולמסלולים,
                    ודיווחי אמת מהוסטלים ומעברי גבול ביבשת.
                  </p>
                </div>
              </div>

              <a
                href="https://www.facebook.com/groups/359722214216952/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto min-h-11 sm:min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-card px-4 text-sm font-bold text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <span>לקהילת הפייסבוק</span>
                <ExternalLink
                  className="h-3.5 w-3.5 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>מדריכי מדינות פעילים:</span>
                </span>
                {ACTIVE_COUNTRY_LINKS.map((country) => (
                  <Link
                    key={country.slug}
                    href={`/countries/${country.slug}`}
                    className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-border bg-muted px-3 py-1 text-xs font-semibold text-foreground transition hover:border-primary/40 hover:bg-primary-soft/60 hover:text-primary-soft-foreground"
                  >
                    <span>{country.nameHe}</span>
                    <ArrowRight
                      className="h-3 w-3 text-muted-foreground rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Live Field Updates (Full-Bleed Warm Stone) */}
      <section
        id="updates"
        aria-labelledby="updates-heading"
        className="scroll-mt-28 border-y border-border bg-muted py-10 sm:py-14"
      >
        <FadeInSection className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-vip-gold" aria-hidden="true" />
              <h2
                id="updates-heading"
                className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl"
              >
                מבזקי שטח ועדכונים חמים
              </h2>
            </div>
            <p className="text-xs text-muted-foreground sm:text-sm">
              התראות מהיבשת, פתיחת מכירות לקרנבל <Bdi>2027</Bdi>, ונהלי כניסה
              עדכניים לאתרים מרכזיים.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {hotUpdates.map((upd) => (
              <Link
                key={upd.id}
                href={upd.href}
                className="group flex items-start justify-between gap-4 px-2 py-4 transition hover:bg-background/70 sm:px-3"
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span
                      className={`rounded-md px-2 py-0.5 font-semibold ${
                        upd.tag === "חירום ובטיחות"
                          ? "bg-danger-soft text-danger-foreground"
                          : "border border-border bg-card text-foreground"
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
                  <h3 className="font-heading text-sm font-bold text-foreground transition-colors group-hover:text-primary sm:text-base">
                    {upd.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {upd.summary}
                  </p>
                </div>

                <ArrowRight
                  className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* Band 3: Field Warnings & Blacklist Advisories (Full-Bleed White) */}
      <section
        id="warnings"
        aria-labelledby="warnings-heading"
        className="scroll-mt-28 bg-background py-10 sm:py-14"
      >
        <FadeInSection className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <AlertTriangle
                className="h-5 w-5 text-danger"
                aria-hidden="true"
              />
              <h2
                id="warnings-heading"
                className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl"
              >
                אזהרות ודיס-המלצות מהשטח
              </h2>
            </div>
            <p className="text-xs text-muted-foreground sm:text-sm">
              דיווחים מאומתים של מטיילים מהשטח על ספקים, אטרקציות ומקומות שכדאי
              להימנע מהם או לנהוג בהם במשנה זהירות.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {safetyWarnings.map((warn) => (
              <article
                key={warn.id}
                className="flex flex-col gap-2.5 rounded-xl border border-border bg-card p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-bold ${
                      warn.severity === "critical"
                        ? "border-danger/25 bg-danger-soft text-danger-foreground"
                        : "border-accent-soft-border bg-accent-soft text-accent-soft-foreground"
                    }`}
                  >
                    {warn.severity === "critical"
                      ? "אזהרה קריטית"
                      : "דיס-המלצה"}
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">
                    {warn.countryNameHe} · {warn.city}
                  </span>
                </div>

                <h3 className="font-heading text-base font-bold leading-snug text-foreground">
                  {warn.title}
                </h3>

                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {warn.details}
                </p>
              </article>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* Band 4: General Backpacking Guides (Full-Bleed Warm Stone) */}
      <section
        id="guides"
        aria-labelledby="guides-heading"
        className="scroll-mt-28 border-y border-border bg-muted py-10 sm:py-14"
      >
        <FadeInSection className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
          <div className="space-y-1">
            <h2
              id="guides-heading"
              className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl"
            >
              מדריכים כלליים לתרמילאים
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              מדריכי רוחב חיוניים לפני ההמראה ובמהלך הטיול: ציוד, כסף, בטיחות
              וספיישל קרנבל.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {communityGuides.map((guide) => {
              const Icon = GUIDE_ICON_MAP[guide.iconName] ?? Sparkles;

              return (
                <article
                  key={guide.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-5 transition hover:border-primary/35 sm:p-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="inline-flex items-center rounded-md bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-soft-foreground">
                        {guide.badge}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-heading text-base font-bold leading-snug text-foreground sm:text-lg">
                        {guide.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {guide.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-border/80 pt-3.5">
                    <Link
                      href={guide.href}
                      className="inline-flex min-h-10 items-center gap-1.5 text-sm font-bold text-primary transition hover:text-primary-hover"
                    >
                      <span>לקריאת המדריך</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </FadeInSection>
      </section>

      {/* Band 5: About Muchiler & Contact (Full-Bleed White) */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-28 bg-background py-10 sm:py-14"
      >
        <FadeInSection className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Info className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2
                id="contact-heading"
                className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl"
              >
                אודות מוצ׳ילר וצור קשר
              </h2>
            </div>
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              מאז <Bdi>2011</Bdi> מוצ׳ילר מלווה מטיילים ישראלים ב-<Bdi>27</Bdi>{" "}
              מדינות בדרום ובמרכז אמריקה — עם מדריכי עומק מהשטח, רשת של מעל{" "}
              <Bdi>800+</Bdi> הטבות מוצ׳יקארד מאומתות ו-<Bdi>0%</Bdi> עמלה מבתי
              העסק המקומיים, כך שכל ההנחה עוברת ישירות למטייל.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-nature px-4 text-sm font-bold text-nature-foreground transition hover:bg-nature-hover"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>ערוץ הוואטסאפ הרשמי</span>
              <ExternalLink
                className="h-3.5 w-3.5 shrink-0 rtl:-scale-x-100"
                aria-hidden="true"
              />
            </a>

            <a
              href="https://www.facebook.com/groups/359722214216952/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-bold text-foreground transition hover:border-primary/40 hover:text-primary"
            >
              <Users className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>קהילת הפייסבוק</span>
              <ExternalLink
                className="h-3.5 w-3.5 shrink-0 rtl:-scale-x-100"
                aria-hidden="true"
              />
            </a>

            <Link
              href="/muchicard"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-vip-surface px-4 text-sm font-bold text-vip-gold transition hover:opacity-95"
            >
              <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>אינדקס מוצ׳יקארד</span>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/tools"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-bold text-foreground transition hover:border-primary/40 hover:text-primary"
            >
              <Wrench className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>כל השירותים והקופונים</span>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
