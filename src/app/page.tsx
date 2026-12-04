import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bus,
  Check,
  Compass,
  CreditCard,
  ExternalLink,
  MessageCircle,
  PlaneTakeoff,
  ShieldCheck,
  Smartphone,
  Stethoscope,
} from "lucide-react";
import {
  getCountries,
  getHotUpdates,
  getPartnerTools,
  getQuickSearchIndex,
} from "@/lib/data";
import { getLiveCurrencyRates } from "@/lib/rates";
import { SITE_URL } from "@/lib/site";
import { HomeSearchTrigger } from "@/components/home/HomeSearchTrigger";
import { CurrencyCalculator } from "@/components/home/CurrencyCalculator";
import { CouponCopyButton } from "@/components/home/CouponCopyButton";
import { Bdi, FadeInSection } from "@/components/motion/MotionPrimitives";

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const QUICK_DESTINATION_LINKS = [
  { label: "פרו", href: "/countries/peru" },
  { label: "ברזיל", href: "/countries/brazil" },
  { label: "ארגנטינה", href: "/countries/argentina" },
  { label: "קולומביה", href: "/countries/colombia" },
  { label: "מקסיקו", href: "/countries/mexico" },
  { label: "מוצ׳יקארד", href: "/muchicard" },
];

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
  const [countries, searchItems, partnerTools, hotUpdates, liveRates] =
    await Promise.all([
      getCountries(),
      getQuickSearchIndex(),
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
        name: "מוצ׳ילר — דרום ומרכז אמריקה",
        url: siteUrl,
        inLanguage: "he-IL",
      },
    ],
  };

  const maxCard = toolsById["max-card"];
  const esim = toolsById["esim"];
  const flyout = toolsById["flyout"];
  const muchibus = toolsById["muchibus"];
  const booking = toolsById["booking"];
  const entrada = toolsById["entrada"];
  const doctorInsurance = toolsById["doctor-insurance"];

  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />

      {/* Band 1 — Full-Photo Hero (AllTrails / Airbnb style) */}
      <section className="relative -mt-[57px] sm:-mt-[65px] flex min-h-[420px] sm:min-h-[520px] lg:min-h-[560px] items-center justify-center bg-vip-surface">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/hero-andes.webp"
            alt="נוף הרי האנדים בדרום אמריקה"
            fill
            priority
            fetchPriority="high"
            quality={78}
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-20 mx-auto w-full max-w-6xl px-4 pt-24 pb-10 sm:px-6 sm:pt-32 sm:pb-14">
          <div className="mx-auto max-w-3xl space-y-4 text-center sm:space-y-5">
            <h1 className="font-heading text-3xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.5rem] text-balance">
              המדריך המלא לדרום ומרכז אמריקה
            </h1>

            <p className="mx-auto max-w-2xl text-sm font-medium text-white/95 sm:text-lg">
              מדריכי עומק ל-27 מדינות, מעל 800 הנחות מוצ׳יקארד, אוטובוסים ואזהרות שטח בזמן אמת.
            </p>

            <div className="pt-1 sm:pt-2">
              <HomeSearchTrigger searchItems={searchItems} />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Destination Links + Minimal Desktop Authority Strip */}
      <div className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <nav
            aria-label="גישה מהירה ליעדים"
            className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto no-scrollbar scroll-fade-end scroll-fade-end-mobile-only md:flex-initial"
          >
            {QUICK_DESTINATION_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-10 shrink-0 items-center rounded-lg border border-border bg-white px-3.5 py-2 text-sm font-semibold text-foreground hover:border-primary/50 hover:text-primary transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex shrink-0 items-center gap-2 text-xs font-medium text-muted-foreground">
            <span>
              מאז <Bdi className="font-semibold text-foreground">2011</Bdi>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <Bdi className="font-semibold text-foreground">27</Bdi> מדינות
              ביבשת
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <Bdi className="font-semibold text-foreground">0%</Bdi> עמלה
              מהעסקים
            </span>
          </div>
        </div>
      </div>

      {/* Band 2 — Destinations in Borderless Airbnb / AllTrails Style */}
      <section
        aria-labelledby="destinations-heading"
        className="bg-background py-10 sm:py-14"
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
                מדריך פרו פעיל במלואו · שאר היעדים מחוברים לאינדקס ההטבות
              </p>
            </div>
            <Link
              href="/countries"
              className="inline-flex min-h-7 shrink-0 items-center gap-1 py-1 text-sm font-bold text-primary hover:underline"
            >
              <span>לכל 27 המדינות</span>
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
              <div className="relative lg:col-span-7 overflow-hidden rounded-xl bg-muted aspect-[16/9] sm:aspect-[21/10] lg:aspect-[16/10]">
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

              <div className="lg:col-span-5 space-y-2.5 text-start">
                <div>
                  <span className="inline-flex items-center rounded-md bg-nature-soft px-2.5 py-0.5 text-xs font-semibold text-nature-soft-foreground">
                    מדריך מלא · 16 נושאים
                  </span>
                </div>

                <h3 className="font-heading text-2xl font-bold leading-tight text-foreground group-hover:text-primary transition sm:text-3xl">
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
                  <div className="relative overflow-hidden rounded-xl bg-muted aspect-[4/3]">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      quality={75}
                      sizes="(max-width: 1024px) 45vw, 20vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="pt-2.5 space-y-0.5 text-start">
                    <h3 className="font-heading text-base font-bold leading-snug text-foreground group-hover:text-primary transition">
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

      {/* Band 3 — MuchiCard VIP Showcase (Solid Deep Navy + Refined Gold + Tilted Mini Card) */}
      <section
        aria-labelledby="muchicard-promo-heading"
        className="bg-background pb-10 sm:pb-14"
      >
        <FadeInSection className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-xl bg-vip-surface p-6 text-vip-foreground sm:p-8 lg:px-10 lg:py-9">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
              {/* Copy + 3 Crisp Value Cues + CTAs */}
              <div className="space-y-4 text-start">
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
                    מעל 800 הנחות ביבשת · <Bdi>₪149</Bdi> לשנה
                  </h2>
                </div>

                {/* 3 Crisp Value Cues */}
                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-vip-foreground/90">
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
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-vip-gold px-5 text-sm font-bold text-vip-gold-foreground hover:bg-vip-gold-hover transition"
                  >
                    <span>להצטרפות למועדון</span>
                    <ArrowRight
                      className="h-4 w-4 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/muchicard"
                    className="inline-flex h-11 items-center justify-center rounded-lg border border-white/25 bg-transparent px-5 text-sm font-semibold text-vip-foreground hover:bg-white/10 transition"
                  >
                    חיפוש הנחות לפי עיר
                  </Link>
                </div>
              </div>

              {/* Desktop Tilted Miniature MUCHI CARD Preview */}
              <div
                aria-hidden="true"
                className="hidden lg:flex shrink-0 items-center justify-center pe-2"
              >
                <div
                  dir="ltr"
                  className="relative w-[276px] -rotate-2 hover:rotate-0 transition-transform duration-300 rounded-xl border border-vip-gold/45 bg-vip-surface p-4 shadow-2xl ring-1 ring-white/10"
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
                          VALID 2026–2027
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

      {/* Band 4 — Partners & Tools (Clean 6-Row Divided List on Warm Stone Band) */}
      <section
        aria-labelledby="services-heading"
        className="border-y border-border bg-muted py-10 sm:py-14"
      >
        <FadeInSection className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1">
              <h2
                id="services-heading"
                className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl"
              >
                כלי דרך ושותפים של מוצ׳ילר
              </h2>
              <p className="text-xs text-muted-foreground sm:text-sm">
                כל ההטבות, ההסעות והשירותים הרשמיים ללא עמלות תיווך
              </p>
            </div>
            <Link
              href="/tools"
              className="inline-flex min-h-7 shrink-0 items-center gap-1 py-1 text-sm font-bold text-primary hover:underline"
            >
              <span>לכל הכלים</span>
              <ArrowRight
                className="h-4 w-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
            {/* Group 1: לפני הטיסה */}
            <div>
              <h3 className="pb-2.5 text-xs font-bold text-muted-foreground">
                לפני הטיסה
              </h3>
              <div className="divide-y divide-border border-y border-border">
                {/* Row 1: ביטוח נסיעות */}
                <div className="flex min-h-14 items-center justify-between gap-3 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-foreground truncate">
                        ביטוח נסיעות לתרמילאים
                      </div>
                      <div className="text-xs text-muted-foreground truncate">
                        כיסוי טרקים, ספורט אתגרי וחילוץ מותאם ליבשת
                      </div>
                    </div>
                  </div>
                  <Link
                    href="/muchicard?join=1"
                    className="inline-flex min-h-7 shrink-0 items-center gap-1 py-1 text-sm font-bold text-primary hover:underline"
                  >
                    <span>להצעה</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                {/* Row 2: כרטיס Max Muchiler */}
                {maxCard && (
                  <div className="flex min-h-14 items-center justify-between gap-3 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <CreditCard
                        className="h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-foreground truncate">
                          {maxCard.shortTitle}
                        </div>
                        <div className="text-xs text-muted-foreground truncate">
                          {maxCard.badge} · גיהוץ ומשיכה בחו״ל
                        </div>
                      </div>
                    </div>
                    <Link
                      href={maxCard.href}
                      className="inline-flex min-h-7 shrink-0 items-center gap-1 py-1 text-sm font-bold text-primary hover:underline"
                    >
                      <span>לפרטים</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                )}

                {/* Row 3: eSIM & FlyOut */}
                {esim && (
                  <div className="flex min-h-14 flex-wrap items-center justify-between gap-2 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <Smartphone
                        className="h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-foreground truncate">
                          <Bdi>eSIM</Bdi> ליבשת וכרטיס יציאה <Bdi>FlyOut</Bdi>
                        </div>
                        <div className="text-xs text-muted-foreground truncate">
                          גלישה מהנחיתה + כרטיס יציאה תוך שניות
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 ms-auto">
                      {esim.couponCode && (
                        <CouponCopyButton code={esim.couponCode} />
                      )}
                      {flyout && (
                        <a
                          href={flyout.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-7 shrink-0 items-center gap-1 py-1 text-sm font-bold text-primary hover:underline"
                        >
                          <PlaneTakeoff
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>FlyOut</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Group 2: כבר בשטח */}
            <div>
              <h3 className="pb-2.5 text-xs font-bold text-muted-foreground">
                כבר בשטח
              </h3>
              <div className="divide-y divide-border border-y border-border">
                {/* Row 1: MuchiBus */}
                {muchibus && (
                  <div className="flex min-h-14 flex-wrap items-center justify-between gap-2 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <Bus
                        className="h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-foreground truncate">
                          {muchibus.shortTitle}
                        </div>
                        <div className="text-xs text-muted-foreground truncate">
                          <Bdi>10%</Bdi> הנחה בהזמנת אוטובוסים ומעבורות
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 ms-auto">
                      {muchibus.couponCode && (
                        <CouponCopyButton code={muchibus.couponCode} />
                      )}
                      <a
                        href={muchibus.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-7 shrink-0 items-center gap-1 py-1 text-sm font-bold text-primary hover:underline"
                      >
                        <span>להזמנה</span>
                        <ExternalLink
                          className="h-3.5 w-3.5 rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                )}

                {/* Row 2: Booking & Entrada */}
                {(booking || entrada) && (
                  <div className="flex min-h-14 flex-wrap items-center justify-between gap-2 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <Compass
                        className="h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-foreground truncate">
                          לינה וטרקים (<Bdi>Booking &amp; Entrada</Bdi>)
                        </div>
                        <div className="text-xs text-muted-foreground truncate">
                          הזמנת לינה גמישה וסיורים בעברית עם ביטול חינם
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 ms-auto">
                      {booking && (
                        <a
                          href={booking.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-7 items-center gap-1 py-1 text-sm font-bold text-primary hover:underline"
                        >
                          <span>Booking</span>
                          <ExternalLink
                            className="h-3 w-3 rtl:-scale-x-100"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                      {entrada && (
                        <a
                          href={entrada.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-7 items-center gap-1 py-1 text-sm font-bold text-primary hover:underline"
                        >
                          <span>Entrada</span>
                          <ExternalLink
                            className="h-3 w-3 rtl:-scale-x-100"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Row 3: רופא עד ההוסטל 24/7 */}
                {doctorInsurance && (
                  <div className="flex min-h-14 items-center justify-between gap-3 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <Stethoscope
                        className="h-4 w-4 shrink-0 text-nature"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-foreground truncate">
                          רופא עד ההוסטל <Bdi>24/7</Bdi>
                        </div>
                        <div className="text-xs text-muted-foreground truncate">
                          מוכר בביטוח · מענה מיידי בוואטסאפ
                        </div>
                      </div>
                    </div>
                    <a
                      href={doctorInsurance.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-7 shrink-0 items-center gap-1 py-1 text-sm font-bold text-nature hover:underline"
                    >
                      <span>וואטסאפ</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* Band 5 — Field Pulse + WhatsApp Community + Wise-style Currency Converter */}
      <section
        aria-labelledby="pulse-heading"
        className="bg-background py-10 sm:py-14"
      >
        <FadeInSection className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2
                id="pulse-heading"
                className="font-heading text-xl font-bold leading-snug text-foreground"
              >
                דופק מהשטח וקהילות
              </h2>
              <Link
                href="/tools#community"
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg bg-nature px-3.5 py-1.5 text-sm font-bold text-nature-foreground hover:bg-nature-hover transition"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>קבוצות הוואטסאפ</span>
              </Link>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {hotUpdates.slice(0, 3).map((upd) => (
                <Link
                  key={upd.id}
                  href={upd.href}
                  className="group flex items-start justify-between gap-3 py-3.5 hover:bg-muted/50 transition px-1"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${
                          upd.tag === "חירום ובטיחות"
                            ? "bg-danger-soft text-danger-foreground"
                            : "bg-muted text-foreground"
                        }`}
                      >
                        {upd.countryNameHe}
                      </span>
                      <span className="text-xs font-medium text-muted-foreground">
                        {upd.dateLabel}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-foreground group-hover:text-primary transition line-clamp-1">
                      {upd.title}
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground line-clamp-2">
                      {upd.summary}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary mt-1 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <CurrencyCalculator
              rates={liveRates.rates}
              isLive={liveRates.isLive}
              updatedLabel={liveRates.updatedLabel}
            />
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
