import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bus,
  Check,
  CreditCard,
  ExternalLink,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import {
  getCountries,
  getHotUpdates,
  getPartnerTools,
} from "@/lib/data";
import { getLiveCurrencyRates } from "@/lib/rates";
import { SITE_URL } from "@/lib/site";
import { HomeSearchTrigger } from "@/components/home/HomeSearchTrigger";
import { CurrencyCalculator } from "@/components/home/CurrencyCalculator";
import { CouponCopyButton } from "@/components/home/CouponCopyButton";
import { Bdi, FadeInSection } from "@/components/motion/MotionPrimitives";
import heroAndes from "../../public/images/hero-andes.webp";

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const COUNTRY_IMAGES: Record<string, { src: string; alt: string }> = {
  peru: {
    src: "/images/country-peru.webp",
    alt: "נוף הרי האנדים ומאצ׳ו פיצ׳ו בפרו",
  },
  brazil: {
    src: "/images/country-brazil.webp",
    alt: "קו החוף והנוף הטרופי של ריו דה ז׳ניירו בברזיל",
  },
  argentina: {
    src: "/images/country-argentina.webp",
    alt: "פסגות פטגוניה והקרחונים בארגנטינה",
  },
  colombia: {
    src: "/images/country-colombia.webp",
    alt: "נופי ההרים והרחובות הצבעוניים בקולומביה",
  },
  mexico: {
    src: "/images/country-mexico.webp",
    alt: "חופי הטורקיז והאתרים העתיקים במקסיקו",
  },
  nicaragua: {
    src: "/images/country-nicaragua.webp",
    alt: "הרי געש ונופי טבע בניקרגואה",
  },
};

export default async function HomePage() {
  const [countries, partnerTools, hotUpdates, liveRates] =
    await Promise.all([
      getCountries(),
      getPartnerTools(),
      getHotUpdates(),
      getLiveCurrencyRates(),
    ]);

  const peru = countries.find((c) => c.slug === "peru") ?? countries[0];
  const otherCountries = countries.filter((c) => c.slug !== peru?.slug);
  const toolsById = Object.fromEntries(partnerTools.map((t) => [t.id, t]));

  const siteUrl = SITE_URL;

  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "מוצ׳ילר (Muchiler)",
        url: siteUrl,
      },
      {
        "@type": "WebSite",
        name: "מוצ׳ילר - דרום ומרכז אמריקה",
        url: siteUrl,
        inLanguage: "he-IL",
      },
    ],
  };

  const maxCard = toolsById["max-card"];
  const muchibus = toolsById["muchibus"];
  const doctorInsurance = toolsById["doctor-insurance"];

  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />

      {/* Band 1 — Tightened Minimalist Hero */}
      <section className="relative -mt-[57px] sm:-mt-[65px] flex min-h-[340px] sm:min-h-[460px] lg:min-h-[500px] items-center justify-center bg-vip-surface">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={heroAndes}
            alt="נוף הרי האנדים בדרום אמריקה"
            fill
            priority
            fetchPriority="high"
            placeholder="blur"
            quality={78}
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-20 mx-auto w-full max-w-6xl px-4 pt-20 pb-8 sm:px-6 sm:pt-28 sm:pb-12">
          <div className="mx-auto max-w-3xl space-y-4 text-center sm:space-y-5">
            <h1 className="font-heading text-3xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.5rem] text-balance">
              המדריך המלא לדרום ומרכז אמריקה
            </h1>

            <p className="mx-auto max-w-2xl text-sm font-medium text-white/95 sm:text-lg">
              מדריכים ל-<Bdi>27</Bdi> מדינות, מעל <Bdi>800</Bdi> הנחות מוצ׳יקארד, אוטובוסים ואזהרות מהשטח.
            </p>

            <div className="pt-1 sm:pt-2">
              <HomeSearchTrigger />
            </div>
          </div>
        </div>
      </section>

      {/* Band 2 (Section 1) — Ultra-Compact Live Field Updates Strip */}
      <section
        aria-labelledby="pulse-heading"
        className="border-y border-border bg-muted py-4 sm:py-5"
      >
        <div className="mx-auto max-w-6xl space-y-3 px-4 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-nature"
                aria-hidden="true"
              />
              <h2
                id="pulse-heading"
                className="font-heading text-sm font-bold text-foreground sm:text-base"
              >
                עדכונים מהשטח
              </h2>
            </div>

            <Link
              href="/community"
              className="inline-flex min-h-8 shrink-0 items-center gap-1 text-xs font-bold text-primary hover:underline sm:text-sm"
            >
              <span>קבוצות ומדריכים</span>
              <ArrowRight
                className="h-3.5 w-3.5 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border lg:grid-cols-3 lg:divide-y-0 lg:gap-4">
            {hotUpdates.slice(0, 3).map((upd) => (
              <Link
                key={upd.id}
                href={upd.href}
                className="group flex items-center justify-between gap-3 py-2.5 first:pt-1 last:pb-1 lg:py-1 lg:first:pt-1 lg:last:pb-1 transition"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex shrink-0 items-center rounded-md px-2 py-0.5 text-xs font-semibold ${
                        upd.tag === "חירום ובטיחות"
                          ? "bg-danger-soft text-danger-foreground"
                          : "border border-border bg-card text-foreground"
                      }`}
                    >
                      {upd.countryNameHe}
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      {upd.dateLabel}
                    </span>
                  </div>
                  <span className="block text-xs font-bold text-foreground transition group-hover:text-primary line-clamp-1 sm:text-sm">
                    {upd.title}
                  </span>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:text-primary rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3 (Section 2) — Destinations (Airbnb / AllTrails clean photography) */}
      <section
        aria-labelledby="destinations-heading"
        className="bg-background py-9 sm:py-14"
      >
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1">
              <h2
                id="destinations-heading"
                className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl"
              >
                יעדים מובילים ביבשת
              </h2>
              <p className="text-xs text-muted-foreground sm:text-sm">
                המדריך המלא לפרו כבר באוויר · לשאר המדינות יש מידע שימושי והטבות מוצ׳יקארד
              </p>
            </div>
            <Link
              href="/countries"
              className="inline-flex min-h-7 shrink-0 items-center gap-1 py-1 text-sm font-bold text-primary hover:underline"
            >
              <span>
                לכל <Bdi>27</Bdi> המדינות
              </span>
              <ArrowRight
                className="h-4 w-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Flagship Spotlight: Peru (Borderless photo + bare sharp typography) */}
          {peru && (
            <Link
              href={`/countries/${peru.slug}`}
              className="group grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-muted sm:aspect-[21/10] lg:col-span-7 lg:aspect-[16/10]">
                <Image
                  src={
                    COUNTRY_IMAGES[peru.slug]?.src ?? "/images/country-peru.webp"
                  }
                  alt={
                    COUNTRY_IMAGES[peru.slug]?.alt ?? `נופי ${peru.nameHe}`
                  }
                  fill
                  quality={75}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="space-y-2.5 text-start lg:col-span-5">
                <div>
                  <span className="inline-flex items-center rounded-md bg-nature-soft px-2.5 py-0.5 text-xs font-semibold text-nature-soft-foreground">
                    מדריך מלא · <Bdi>16</Bdi> נושאים
                  </span>
                </div>

                <h3 className="font-heading text-2xl font-bold leading-tight text-foreground transition group-hover:text-primary sm:text-3xl">
                  {peru.nameHe}
                </h3>

                <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2 sm:text-base">
                  {peru.tagline}
                </p>

                <p className="text-xs font-medium text-muted-foreground">
                  עונה מומלצת:{" "}
                  {peru.shortSeason ?? peru.bestSeason.split("•")[0].trim()} ·
                  מטבע: <Bdi>{peru.currencyCode}</Bdi>
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-sm font-bold text-primary">
                  <span>
                    <Bdi>{peru.benefitsCount}+</Bdi> הטבות מוצ׳יקארד
                  </span>
                  <span className="inline-flex items-center gap-1 group-hover:underline">
                    <span>למדריך המלא</span>
                    <ArrowRight
                      className="h-4 w-4 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </Link>
          )}

          {/* Other Top Countries: Borderless photo + 2-3 tight bare typography lines */}
          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto no-scrollbar scroll-fade-end scroll-fade-end-mobile-only px-4 pb-1 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:pb-0">
            {otherCountries.map((country) => {
              const img = COUNTRY_IMAGES[country.slug] ?? {
                src: "/images/hero-andes.webp",
                alt: `נופי ${country.nameHe}`,
              };
              return (
                <Link
                  key={country.slug}
                  href={`/countries/${country.slug}`}
                  className="group w-[42vw] min-w-[155px] max-w-[190px] shrink-0 snap-start lg:w-auto lg:min-w-0 lg:max-w-none"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      quality={75}
                      sizes="(max-width: 1024px) 45vw, 20vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="space-y-0.5 pt-2.5 text-start">
                    <h3 className="font-heading text-base font-bold leading-snug text-foreground transition group-hover:text-primary">
                      {country.nameHe}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {country.shortSeason ?? country.highlights[0]}
                    </p>
                    <p className="text-xs font-semibold text-primary">
                      <Bdi>{country.benefitsCount}+</Bdi> הטבות
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 4 (Section 3) — MuchiCard VIP Showcase */}
      <section
        aria-labelledby="muchicard-promo-heading"
        className="bg-background pb-9 sm:pb-14"
      >
        <FadeInSection className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-xl bg-vip-surface p-5 text-vip-foreground sm:p-8 lg:px-10 lg:py-9">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
              {/* Copy + 3 Crisp Value Cues + CTAs */}
              <div className="space-y-3.5 text-start sm:space-y-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-vip-gold">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <Bdi className="font-bold">MUCHICARD VIP</Bdi>
                    <span aria-hidden="true">·</span>
                    <span>מועדון ההטבות הרשמי של מוצ׳ילר</span>
                  </div>
                  <h2
                    id="muchicard-promo-heading"
                    className="font-heading text-2xl font-extrabold leading-snug text-vip-foreground sm:text-3xl text-balance"
                  >
                    מעל <Bdi>800</Bdi> הנחות ביבשת · <Bdi>₪149</Bdi> לשנה
                  </h2>
                </div>

                {/* 3 Crisp Value Cues */}
                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-vip-foreground/90 sm:text-sm">
                  <li className="inline-flex items-center gap-1.5">
                    <Check
                      className="h-4 w-4 shrink-0 text-vip-gold"
                      aria-hidden="true"
                    />
                    <span>
                      <Bdi>0%</Bdi> עמלה מהעסקים
                    </span>
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <Check
                      className="h-4 w-4 shrink-0 text-vip-gold"
                      aria-hidden="true"
                    />
                    <span>
                      כרטיסי יציאה <Bdi>FlyOut</Bdi> חינם
                    </span>
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <Check
                      className="h-4 w-4 shrink-0 text-vip-gold"
                      aria-hidden="true"
                    />
                    <span>שמירה אופליין בנייד</span>
                  </li>
                </ul>

                <div className="flex flex-col items-stretch gap-2.5 pt-1 sm:flex-row sm:items-center">
                  <Link
                    href="/muchicard?join=1"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-vip-gold px-5 text-sm font-bold text-vip-gold-foreground transition hover:bg-vip-gold-hover"
                  >
                    <span>להצטרפות למוצ׳יקארד</span>
                    <ArrowRight
                      className="h-4 w-4 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/muchicard"
                    className="inline-flex h-11 items-center justify-center rounded-lg border border-white/25 bg-transparent px-5 text-sm font-semibold text-vip-foreground transition hover:bg-white/10"
                  >
                    לעמוד מוצ׳יקארד המלא
                  </Link>
                </div>
              </div>

              {/* Desktop Tilted Miniature MUCHI CARD Preview */}
              <div
                aria-hidden="true"
                className="hidden shrink-0 items-center justify-center pe-2 lg:flex"
              >
                <div
                  dir="ltr"
                  className="relative w-[276px] -rotate-2 rounded-xl border border-vip-gold/45 bg-vip-surface p-4 shadow-2xl ring-1 ring-white/10 transition-transform duration-300 hover:rotate-0"
                >
                  <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-white/10 via-transparent to-vip-gold/15" />

                  <div className="relative space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-heading text-base font-extrabold tracking-tight text-vip-foreground">
                        MUCHI <span className="text-vip-gold">CARD</span>
                      </div>
                      <span className="rounded-md border border-vip-gold/40 bg-vip-gold/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-vip-gold">
                        VIP MEMBER
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-vip-gold/35 bg-white/10 text-xs font-extrabold text-vip-gold">
                        OC
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold tracking-wider text-vip-foreground">
                          OMER COHEN
                        </div>
                        <div className="text-xs font-medium text-vip-foreground/70 tabular-nums">
                          VALID 2026-2027
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/15 pt-2.5 text-xs font-semibold">
                      <span className="text-vip-gold tabular-nums">
                        800+ DISCOUNTS · LATAM
                      </span>
                      <ShieldCheck className="h-3.5 w-3.5 text-vip-gold" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* Band 5 (Section 4) — 4 Visual Flagship Services + Currency Calculator */}
      <section
        aria-labelledby="services-heading"
        className="border-t border-border bg-muted py-10 sm:py-14"
      >
        <FadeInSection className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1">
              <h2
                id="services-heading"
                className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl"
              >
                שירותים לדרך ומחשבון מט״ח
              </h2>
              <p className="text-xs text-muted-foreground sm:text-sm">
                שירותים וקופונים לטיול, בלי עמלות תיווך
              </p>
            </div>
            <Link
              href="/tools"
              className="inline-flex min-h-7 shrink-0 items-center gap-1 py-1 text-sm font-bold text-primary hover:underline"
            >
              <span>לכל השירותים והכלים</span>
              <ArrowRight
                className="h-4 w-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
            {/* Start Column: 4 Flagship Service Cards + Tools Hub CTA */}
            <div className="space-y-4 lg:col-span-6">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {/* Card 1: ביטוח נסיעות לתרמילאים */}
                <div className="flex flex-col justify-between gap-3.5 rounded-xl border border-border bg-card p-4 shadow-xs">
                  <div className="space-y-2.5 text-start">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="inline-flex items-center rounded-md bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-soft-foreground">
                        סוכן אישי
                      </span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-heading text-sm font-bold leading-snug text-foreground sm:text-base">
                        ביטוח נסיעות לתרמילאים
                      </h3>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        כיסוי טרקים, ספורט אתגרי וחילוץ מותאם ליבשת
                      </p>
                    </div>
                  </div>
                  <div className="pt-1">
                    <Link
                      href="/tools#travel-insurance"
                      className="inline-flex min-h-8 items-center gap-1 text-xs font-bold text-primary hover:underline sm:text-sm"
                    >
                      <span>לפרטים והצעה</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>

                {/* Card 2: כרטיס Max מוצ׳ילר */}
                <div className="flex flex-col justify-between gap-3.5 rounded-xl border border-border bg-card p-4 shadow-xs">
                  <div className="space-y-2.5 text-start">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                        <CreditCard className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="inline-flex items-center rounded-md bg-primary-soft px-2 py-0.5 text-xs font-semibold text-primary-soft-foreground">
                        <Bdi>1%</Bdi> עמלה · <Bdi>0 ₪</Bdi>
                      </span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-heading text-sm font-bold leading-snug text-foreground sm:text-base">
                        כרטיס <Bdi>Max</Bdi> מוצ׳ילר
                      </h3>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        גיהוץ ומשיכה בחו״ל ללא דמי כרטיס וללא תפיסת מסגרת
                      </p>
                    </div>
                  </div>
                  <div className="pt-1">
                    {maxCard ? (
                      <a
                        href={maxCard.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-8 items-center gap-1 text-xs font-bold text-primary hover:underline sm:text-sm"
                      >
                        <span>להזמנת הכרטיס</span>
                        <ExternalLink
                          className="h-3.5 w-3.5 rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <Link
                        href="/tools#max-card"
                        className="inline-flex min-h-8 items-center gap-1 text-xs font-bold text-primary hover:underline sm:text-sm"
                      >
                        <span>להזמנת הכרטיס</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </div>

                {/* Card 3: MuchiBus אוטובוסים */}
                <div className="flex flex-col justify-between gap-3.5 rounded-xl border border-border bg-card p-4 shadow-xs">
                  <div className="space-y-2.5 text-start">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                        <Bus className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="inline-flex items-center rounded-md bg-primary-soft px-2 py-0.5 text-xs font-semibold text-primary-soft-foreground">
                        <Bdi>10%</Bdi> הנחה
                      </span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-heading text-sm font-bold leading-snug text-foreground sm:text-base">
                        <Bdi>MuchiBus</Bdi> אוטובוסים
                      </h3>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        נסיעות ומעבורות במיטות <Bdi>180°</Bdi> עם תמיכה בוואטסאפ
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    {muchibus?.couponCode && (
                      <CouponCopyButton code={muchibus.couponCode} />
                    )}
                    {muchibus ? (
                      <a
                        href={muchibus.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-8 items-center gap-1 text-xs font-bold text-primary hover:underline sm:text-sm"
                      >
                        <span>להזמנה</span>
                        <ExternalLink
                          className="h-3.5 w-3.5 rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <Link
                        href="/tools#muchibus"
                        className="inline-flex min-h-8 items-center gap-1 text-xs font-bold text-primary hover:underline sm:text-sm"
                      >
                        <span>להזמנה</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </div>

                {/* Card 4: רופא עד ההוסטל 24/7 */}
                <div className="flex flex-col justify-between gap-3.5 rounded-xl border border-nature/25 bg-card p-4 shadow-xs">
                  <div className="space-y-2.5 text-start">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-nature text-nature-foreground">
                        <Stethoscope className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="inline-flex items-center rounded-md bg-nature-soft px-2 py-0.5 text-xs font-semibold text-nature-soft-foreground">
                        זמינות <Bdi>24/7</Bdi>
                      </span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-heading text-sm font-bold leading-snug text-foreground sm:text-base">
                        רופא עד ההוסטל <Bdi>24/7</Bdi>
                      </h3>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        רופא בדוק שמגיע לחדר בהוסטל · מוכר להחזר בביטוח
                      </p>
                    </div>
                  </div>
                  <div className="pt-1">
                    {doctorInsurance ? (
                      <a
                        href={doctorInsurance.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-8 items-center gap-1 text-xs font-bold text-nature hover:underline sm:text-sm"
                      >
                        <span>פנייה בוואטסאפ</span>
                        <ExternalLink
                          className="h-3.5 w-3.5 rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <Link
                        href="/tools#doctor-insurance"
                        className="inline-flex min-h-8 items-center gap-1 text-xs font-bold text-nature hover:underline sm:text-sm"
                      >
                        <span>פנייה בוואטסאפ</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <Link
                  href="/tools"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover sm:min-h-10 sm:w-auto"
                >
                  <span>
                    לכל השירותים, הקופונים ו-<Bdi>eSIM</Bdi>
                  </span>
                  <ArrowRight
                    className="h-4 w-4 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* End Column: Currency Calculator */}
            <div className="lg:col-span-6">
              <CurrencyCalculator
                rates={liveRates.rates}
                isLive={liveRates.isLive}
                updatedLabel={liveRates.updatedLabel}
              />
            </div>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
