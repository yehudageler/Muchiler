import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Check,
  ChevronLeft,
  Compass,
  WifiOff,
} from "lucide-react";
import {
  getCountries,
  getHotUpdates,
  getPartnerTools,
} from "@/lib/data";
import { getLiveCurrencyRates } from "@/lib/rates";
import { SITE_URL } from "@/lib/site";
import { serializeJsonLd } from "@/lib/utils";
import { HomeSearchTrigger } from "@/components/home/HomeSearchTrigger";
import { HomeServicesSection } from "@/components/home/HomeServicesSection";
import { Bdi, renderBidiText } from "@/components/ui/bdi";
import { FeaturedCountryCard } from "@/components/country/FeaturedCountryCard";
import {
  FadeInSection,
  VipSheenTrigger,
} from "@/components/motion/MotionPrimitives";
import { HERO_ANDES_IMAGE, getCountryImage } from "@/lib/country-images";
import { SectionBand } from "@/components/ui/section-band";
import type { HotUpdate } from "@/types/muchiler";

const HEBREW_MONTHS = [
  "ינואר",
  "פברואר",
  "מרץ",
  "אפריל",
  "מאי",
  "יוני",
  "יולי",
  "אוגוסט",
  "ספטמבר",
  "אוקטובר",
  "נובמבר",
  "דצמבר",
] as const;

function formatUpdateDateLabel(dateLabel: string): string {
  const match = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(dateLabel.trim());
  if (!match) return dateLabel;
  const monthIdx = Number.parseInt(match[2], 10) - 1;
  const monthName = HEBREW_MONTHS[monthIdx];
  return monthName ? `${monthName} ${match[3]}` : dateLabel;
}

function getUpdateTagBadgeClass(tag: HotUpdate["tag"]): string {
  if (tag === "חירום ובטיחות") {
    return "border-danger-soft-border bg-danger-soft text-danger-foreground";
  }
  if (tag === "קרנבל 2027") {
    return "border-accent-soft-border bg-accent-soft text-accent-soft-foreground";
  }
  return "border-primary-soft-border bg-primary-soft text-primary-soft-foreground";
}

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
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

  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />

      {/* Band 1 — Tightened Minimalist Hero */}
      <section
        id="home-hero"
        className="hero-parallax-section relative -mt-[57px] sm:-mt-[65px] flex min-h-[340px] sm:min-h-[460px] lg:min-h-[500px] items-center justify-center bg-vip-surface"
      >
        <div className="absolute inset-0 overflow-clip">
          <Image
            src={HERO_ANDES_IMAGE.src}
            alt={HERO_ANDES_IMAGE.alt}
            fill
            preload
            fetchPriority="high"
            placeholder="blur"
            quality={75}
            sizes="100vw"
            className="hero-parallax-img object-cover object-center"
          />
          <div className="hero-scrim absolute inset-0" aria-hidden="true" />
        </div>

        <div className="relative z-20 mx-auto w-full max-w-6xl px-4 pt-20 pb-8 sm:px-6 sm:pt-28 sm:pb-12">
          <div className="mx-auto max-w-3xl space-y-4 text-center sm:space-y-5">
            <h1 className="font-heading text-3xl font-extrabold leading-[1.12] text-white sm:text-5xl lg:text-[3.5rem]">
              <span className="block">המדריך המלא</span>
              <span className="block">לדרום ומרכז אמריקה</span>
            </h1>

            <p className="mx-auto max-w-2xl text-sm font-medium text-white/95 sm:text-lg">
              מדריכים ל-<Bdi>27</Bdi> יעדים, מעל <Bdi>800</Bdi> הנחות מוצ׳יקארד, אוטובוסים ואזהרות מהשטח.
            </p>

            <div className="pt-1 sm:pt-2">
              <HomeSearchTrigger />
            </div>
          </div>
        </div>
      </section>

      {/* Band 2 (Section 1) — Ultra-Compact Live Field Updates Strip */}
      <SectionBand
        surface="slate"
        padding="compact"
        ariaLabelledBy="pulse-heading"
        className="border-b border-card-edge"
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span
                className="live-dot-pulse h-2 w-2 shrink-0 rounded-full bg-nature"
                aria-hidden="true"
              />
              <h2
                id="pulse-heading"
                className="font-heading text-sm font-bold text-heading sm:text-base"
              >
                עדכונים מהשטח
              </h2>
            </div>

            <Link
              href="/community"
              className="group inline-flex min-h-10 shrink-0 items-center gap-1 text-sm font-bold text-primary hover:underline"
            >
              <span>קהילה ואזהרות</span>
              <ChevronLeft
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 divide-y divide-card-edge lg:grid-cols-3 lg:divide-y-0 lg:divide-x lg:divide-card-edge">
            {hotUpdates.slice(0, 3).map((upd) => (
              <Link
                key={upd.id}
                href={upd.href}
                className="group flex items-center justify-between gap-3 py-2.5 first:pt-1 last:pb-1 lg:px-5 lg:py-1 lg:first:ps-0 lg:first:pt-1 lg:last:pe-0 lg:last:pb-1 transition"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                    <span
                      className={`inline-block shrink-0 rounded-md border px-2 py-0.5 text-sm font-semibold leading-tight ${getUpdateTagBadgeClass(
                        upd.tag
                      )}`}
                    >
                      {renderBidiText(upd.tag)}
                    </span>
                    <span className="font-semibold text-heading">
                      {upd.countryNameHe}
                    </span>
                    <span aria-hidden="true" className="text-muted-foreground">
                      ·
                    </span>
                    <span className="truncate text-muted-foreground">
                      {renderBidiText(formatUpdateDateLabel(upd.dateLabel))}
                    </span>
                  </div>
                  <span className="block text-sm font-bold text-heading transition group-hover:text-primary line-clamp-1">
                    {renderBidiText(upd.title)}
                  </span>
                </div>
                <ChevronLeft
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-x-0.5 group-hover:text-primary motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </SectionBand>

      {/* Band 3 (Section 2) — Destinations (Airbnb / AllTrails clean photography) */}
      <SectionBand
        surface="white"
        bordered={false}
        ariaLabelledBy="destinations-heading"
        padding="compact"
        className="sm:py-12"
      >
        <div className="space-y-5 sm:space-y-8">
          <div className="space-y-1 text-start">
            <div className="flex items-baseline justify-between gap-2">
              <h2
                id="destinations-heading"
                className="font-heading text-lg font-bold leading-snug text-heading sm:text-[28px]"
              >
                יעדים מובילים ביבשת
              </h2>
              <Link
                href="/countries"
                className="group inline-flex min-h-10 shrink-0 items-center gap-1 whitespace-nowrap text-sm font-bold text-primary hover:underline"
              >
                <span>
                  לכל <Bdi>27</Bdi> היעדים
                </span>
                <ChevronLeft
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              מדריכי שטח, עונות מומלצות והטבות מוצ׳יקארד ברחבי היבשת
            </p>
          </div>

          {/* Flagship Spotlight: Peru */}
          {peru && (
            <FeaturedCountryCard
              country={peru}
              metaLine={
                <>
                  <Bdi>6</Bdi> פרקים · <Bdi>20</Bdi> נושאים
                </>
              }
            />
          )}

          {/* Other Top Countries: Borderless photo + 2-3 tight bare typography lines */}
          <div className="-mx-4 flex snap-x snap-proximity gap-4 overflow-x-auto no-scrollbar scroll-fade-end scroll-fade-end-mobile-only px-4 scroll-px-4 pb-1 sm:mx-0 sm:px-0 sm:scroll-px-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:pb-0">
            {otherCountries.map((country) => {
              const img = getCountryImage(country.slug, country.nameHe);
              return (
                <Link
                  key={country.slug}
                  href={`/countries/${country.slug}`}
                  className="group w-[42vw] min-w-[155px] max-w-[190px] shrink-0 snap-start lg:w-auto lg:min-w-0 lg:max-w-none"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      placeholder="blur"
                      quality={75}
                      sizes="(max-width: 1024px) 45vw, 20vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="space-y-0.5 pt-2.5 text-start">
                    <h3 className="font-heading text-base font-bold leading-snug text-heading transition group-hover:text-primary">
                      {country.nameHe}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-1">
                      {country.shortSeason ?? country.highlights[0]}
                    </p>
                    <p
                      className={`text-sm ${
                        country.isMuchiCardLive
                          ? "font-semibold text-primary"
                          : "font-medium text-muted-foreground"
                      }`}
                    >
                      מעל <Bdi>{country.benefitsCount}</Bdi> הטבות
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </SectionBand>

      {/* Band 4 (Section 3) — MuchiCard VIP Showcase (Stitch VIP Pass & Watermark) */}
      <SectionBand
        surface="white"
        bordered={false}
        padding="none"
        ariaLabelledBy="muchicard-promo-heading"
        className="pb-10 sm:pb-14"
      >
        <FadeInSection>
          <VipSheenTrigger>
            <div className="vip-sheen-mobile-lg relative overflow-hidden rounded-xl bg-vip-surface border border-white/10 px-5 py-6 text-vip-foreground shadow-card sm:p-8 lg:px-10 lg:py-9">
            <Compass
              aria-hidden="true"
              strokeWidth={1.25}
              className="pointer-events-none absolute -top-6 -end-6 h-40 w-40 text-white/[0.04] lg:h-56 lg:w-56"
            />

            <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
              <div className="space-y-3.5 text-start sm:space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-vip-gold/30 bg-vip-gold/15 px-2.5 py-1 text-sm font-bold text-vip-gold">
                  <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>מועדון ההטבות של מוצ׳ילר</span>
                </span>

                <div className="space-y-1.5">
                  <h2
                    id="muchicard-promo-heading"
                    className="font-heading text-2xl font-extrabold leading-snug text-white sm:text-3xl text-balance"
                  >
                    מעל <Bdi>800</Bdi> הנחות מוצ׳יקארד ביבשת
                  </h2>
                  <p className="text-base font-bold text-vip-gold sm:text-lg">
                    <Bdi>149</Bdi>{"\u00A0"}₪ לשנה
                  </p>
                  <p className="text-sm text-white/85">
                    מחזיר את עצמו כבר בשבוע הראשון: <Bdi>10%-15%</Bdi> הנחה בהוסטלים,{" "}
                    <Bdi>60-150 ₪</Bdi> חיסכון בטרקים ובאטרקציות וכרטיסי יציאה{" "}
                    <Bdi>FlyOut</Bdi> חינם.
                  </p>
                </div>

                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-white/90">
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
                    <span>עובד אופליין בנייד</span>
                  </li>
                </ul>

                <div className="flex flex-col items-stretch gap-2.5 pt-1 sm:flex-row sm:items-center sm:gap-3">
                  <Link
                    href="/muchicard?join=1"
                    className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-vip-gold px-5 text-sm font-bold text-vip-gold-foreground transition hover:bg-vip-gold-hover"
                  >
                    <span>להצטרפות למוצ׳יקארד</span>
                    <ChevronLeft
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/muchicard"
                    className="group inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-4 text-sm font-semibold text-white transition hover:bg-white/15"
                  >
                    <span>לעמוד מוצ׳יקארד המלא</span>
                    <ChevronLeft
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              {/* Desktop Hebrew Digital MuchiCard VIP Pass Preview */}
              <div
                aria-hidden="true"
                className="hidden shrink-0 lg:block lg:w-[360px]"
              >
                <div className="vip-sheen relative flex min-h-[196px] flex-col justify-between overflow-hidden rounded-xl border border-vip-gold/35 bg-gradient-to-br from-vip-surface-mid to-vip-surface-deep p-6 shadow-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-white">
                      <Compass className="h-5 w-5 text-vip-gold shrink-0" />
                      <span className="font-heading text-base font-bold">
                        מוצ׳יקארד
                      </span>
                    </div>
                    <span className="rounded-lg border border-vip-gold/30 bg-vip-gold/15 px-2.5 py-0.5 text-sm font-bold text-vip-gold">
                      חבר מועדון
                    </span>
                  </div>

                  <div className="space-y-1 py-3 text-start">
                    <div className="text-sm text-white/80">
                      כרטיס חבר דיגיטלי אישי
                    </div>
                    <div className="font-heading text-xl font-bold text-white">
                      דרום ומרכז אמריקה
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-3 text-sm text-white/85">
                    <span className="inline-flex items-center gap-1.5">
                      <WifiOff className="h-4 w-4 text-vip-gold shrink-0" />
                      <span>עובד אופליין</span>
                    </span>
                    <span>
                      <Bdi>800+</Bdi> הטבות
                    </span>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </VipSheenTrigger>
        </FadeInSection>
      </SectionBand>

      {/* Band 5 (Section 4) — 4 Visual Flagship Services + Currency Calculator */}
      <HomeServicesSection
        partnerTools={partnerTools}
        rates={liveRates.rates}
        isLive={liveRates.isLive}
        updatedLabel={liveRates.updatedLabel}
      />
    </div>
  );
}
