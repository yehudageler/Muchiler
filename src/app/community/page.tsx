import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Coins,
  Flame,
  Info,
  MapPin,
  MessageCircle,
  PlaneTakeoff,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  getCommunityGuides,
  getHotUpdates,
  getPartnerTools,
  getSafetyWarnings,
} from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import {
  COUNTRY_IMAGES,
  HERO_ANDES_IMAGE,
  type CountryImageAsset,
} from "@/lib/country-images";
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

const GUIDE_IMAGE_MAP: Record<string, CountryImageAsset> = {
  "pre-trip": HERO_ANDES_IMAGE,
  "carnival-2027": COUNTRY_IMAGES.brazil,
  "money-budget": COUNTRY_IMAGES.colombia,
  "gear-safety": COUNTRY_IMAGES.peru,
};

const ACTIVE_COUNTRY_LINKS = [
  { slug: "peru", nameHe: "פרו" },
  { slug: "brazil", nameHe: "ברזיל" },
  { slug: "argentina", nameHe: "ארגנטינה" },
  { slug: "colombia", nameHe: "קולומביה" },
  { slug: "mexico", nameHe: "מקסיקו" },
] as const;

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
  const standardWarnings = safetyWarnings.filter(
    (w) => w.severity !== "critical"
  );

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
        <div className="mx-auto max-w-6xl space-y-2.5 px-4 sm:px-6">
          <h1 className="font-heading text-2xl font-extrabold leading-tight text-foreground sm:text-4xl">
            קבוצות, עדכוני שטח ומדריכים
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            קהילת המטיילים של מוצ׳ילר לעונת <Bdi>2026-2027</Bdi>: ערוץ העדכונים
            הרשמי בוואטסאפ, קהילת הפייסבוק, עדכונים שוטפים מהשטח ומדריכי ההכנה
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
            <p className="text-sm text-muted-foreground">
              חיבור ישיר למטיילים שכבר בשטח, התראות בטיחות ועדכונים שוטפים מכל
              רחבי אמריקה הלטינית.
            </p>
          </div>

          {/* Official WhatsApp Updates Channel Banner */}
          <div className="flex flex-col gap-4 rounded-xl bg-nature p-5 text-white shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex min-w-0 items-start gap-3.5">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/15 text-white">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 space-y-1">
                <h3 className="font-heading text-base font-bold text-white sm:text-lg">
                  ערוץ העדכונים הרשמי של מוצ׳ילר בוואטסאפ
                </h3>
                <p className="text-sm leading-relaxed text-white/85">
                  התראות מזג אוויר, שינויים במעברי גבול, אזהרות בטיחות ועדכוני
                  קרנבל בזמן אמת, בלי רעש ובלי ספאם.
                </p>
              </div>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto min-h-11 sm:min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-white px-4 text-sm font-bold text-nature shadow-sm transition hover:bg-white/90"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>הצטרפות לערוץ הרשמי</span>
              <span className="sr-only"> (נפתח בחלון חדש)</span>
            </a>
          </div>

          {/* Facebook Community Companion Card + Active Country Guides Strip */}
          <div className="flex flex-col gap-5 rounded-xl border border-card-edge bg-surface/55 p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 space-y-1">
                  <h3 className="font-heading text-base font-bold text-foreground sm:text-lg">
                    קהילת הפייסבוק של מוצ׳ילר
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    התייעצות עם מטיילים ותיקים, מציאת שותפים לטרקים ולמסלולים
                    ועדכונים שוטפים מהוסטלים ומעברי גבול.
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
                <ArrowRight
                  className="h-3.5 w-3.5 rtl:rotate-180"
                  aria-hidden="true"
                />
                <span className="sr-only"> (נפתח בחלון חדש)</span>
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

      {/* Band 2: Live Field Updates (Editorial Divided List on White) */}
      <section
        id="updates"
        aria-labelledby="updates-heading"
        className="scroll-mt-28 border-t border-border bg-background py-10 sm:py-14"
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
            <p className="text-sm text-muted-foreground">
              התראות מהיבשת, פתיחת מכירות לקרנבל <Bdi>2027</Bdi>, ונהלי כניסה
              עדכניים לאתרים מרכזיים.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {hotUpdates.map((upd) => (
              <Link
                key={upd.id}
                href={upd.href}
                className="group flex items-start justify-between gap-4 px-2 py-4 transition hover:bg-muted/70 sm:px-3"
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span
                      className={`font-semibold ${
                        upd.tag === "חירום ובטיחות"
                          ? "rounded-md bg-danger-soft px-2 py-0.5 text-danger-foreground"
                          : "text-foreground"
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
                  <p className="text-sm leading-relaxed text-muted-foreground">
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

      {/* Band 3: Field Warnings & Blacklist Advisories (Card Canvas Surface) */}
      <section
        id="warnings"
        aria-labelledby="warnings-heading"
        className="scroll-mt-28 border-y border-border bg-surface py-10 sm:py-14"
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
            <p className="text-sm text-muted-foreground">
              דיווחים מאומתים של מטיילים מהשטח על ספקים, אטרקציות ומקומות שכדאי
              להימנע מהם או לנהוג בהם במשנה זהירות.
            </p>
          </div>

          {criticalWarnings.length > 0 && (
            <div className="space-y-4">
              {criticalWarnings.map((warn) => (
                <article
                  key={warn.id}
                  className="overflow-hidden rounded-xl border border-danger/35 bg-card shadow-card"
                >
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-b border-danger/15 bg-danger-soft/75 px-4 py-2.5 sm:px-5">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-danger-foreground">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-danger text-white">
                        <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>סכנת חיים · אזהרה קריטית</span>
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-white/80 px-2 py-0.5 text-xs font-semibold text-danger-foreground">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {formatWarningLocation(warn.countryNameHe, warn.city)}
                      </span>
                    </span>
                  </div>

                  <div className="space-y-1.5 px-4 py-4 sm:px-5">
                    <h3 className="font-heading text-base font-extrabold leading-snug text-foreground sm:text-lg">
                      {renderBidiText(formatWarningTitle(warn.title))}
                    </h3>
                    <p className="max-w-4xl text-sm leading-relaxed text-foreground/90">
                      {renderBidiText(warn.details)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-2">
            {standardWarnings.map((warn) => (
              <article
                key={warn.id}
                className="flex flex-col overflow-hidden rounded-xl border border-card-edge bg-card shadow-card"
              >
                <div className="flex flex-wrap items-center gap-2 border-b border-card-edge/70 bg-surface/55 px-4 py-2.5 sm:px-5">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-surface-chip px-2 py-0.5 text-xs font-semibold text-foreground/85">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-primary/80"
                      aria-hidden="true"
                    />
                    <span>
                      {formatWarningLocation(warn.countryNameHe, warn.city)}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent-soft-foreground">
                    <AlertTriangle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>דיס-המלצה</span>
                  </span>
                </div>

                <div className="space-y-1.5 px-4 py-3.5 sm:px-5 sm:py-4">
                  <h3 className="font-heading text-base font-bold leading-snug text-foreground">
                    {renderBidiText(formatWarningTitle(warn.title))}
                  </h3>

                  <p className="text-sm leading-relaxed text-foreground/90">
                    {renderBidiText(warn.details)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* Band 4: General Backpacking Guides (Borderless Photography Cards on White) */}
      <section
        id="guides"
        aria-labelledby="guides-heading"
        className="scroll-mt-28 bg-background py-10 sm:py-14"
      >
        <FadeInSection className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
          <div className="space-y-1">
            <h2
              id="guides-heading"
              className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl"
            >
              מדריכים כלליים לתרמילאים
            </h2>
            <p className="text-sm text-muted-foreground">
              מדריכים כלליים שיעזרו לכם לפני הטיסה ובדרך: ציוד, כסף, בטיחות
              וקרנבל.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
            {communityGuides.map((guide) => {
              const Icon = GUIDE_ICON_MAP[guide.iconName] ?? Sparkles;
              const guideImage = GUIDE_IMAGE_MAP[guide.id] ?? HERO_ANDES_IMAGE;

              return (
                <Link
                  key={guide.id}
                  href={guide.href}
                  className="group flex flex-col space-y-3"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-muted">
                    <Image
                      src={guideImage.src}
                      alt={guideImage.alt}
                      fill
                      placeholder="blur"
                      quality={75}
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between space-y-2.5">
                    <div className="space-y-2">
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-surface-chip px-2 py-0.5 text-xs font-semibold text-foreground/85">
                        <Icon
                          className="h-3.5 w-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{guide.badge}</span>
                      </span>

                      <div className="space-y-1">
                        <h3 className="font-heading text-base font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-lg">
                          {guide.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {guide.subtitle}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 pt-0.5 text-sm font-bold text-primary group-hover:underline">
                      <span>לקריאת המדריך</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </FadeInSection>
      </section>

      {/* Band 5: About Muchiler & Contact (Cool Slate Surface) */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-28 border-t border-border bg-surface py-10 sm:py-14"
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
              מדינות בדרום ובמרכז אמריקה, עם מדריכים מהשטח ומעל <Bdi>800</Bdi>{" "}
              הנחות מוצ׳יקארד בדוקות. אנחנו לוקחים <Bdi>0%</Bdi> עמלה מבתי
              העסק, כך שכל ההנחה עוברת ישירות אליכם.
            </p>
          </div>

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
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 rtl:rotate-180"
                  aria-hidden="true"
                />
                <span className="sr-only"> (נפתח בחלון חדש)</span>
              </a>

              <Link
                href="/muchicard"
                className="inline-flex min-h-10 items-center gap-1 text-sm font-bold text-primary hover:underline"
              >
                <span>אינדקס מוצ׳יקארד</span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/tools"
                className="inline-flex min-h-10 items-center gap-1 text-sm font-bold text-primary hover:underline"
              >
                <span>כל השירותים והקופונים</span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
