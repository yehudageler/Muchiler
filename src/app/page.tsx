import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bus,
  Compass,
  CreditCard,
  ExternalLink,
  Flame,
  PlaneTakeoff,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import {
  getCountries,
  getCurrencyRates,
  getHotUpdates,
  getMuchicardBenefits,
  getPartnerTools,
} from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { HomeSearchTrigger } from "@/components/home/HomeSearchTrigger";
import { CurrencyCalculator } from "@/components/home/CurrencyCalculator";
import { CouponCopyButton } from "@/components/home/CouponCopyButton";
import { DestinationCoverSvg } from "@/components/home/DestinationCoverSvg";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Bus,
  Compass,
  PlaneTakeoff,
  CreditCard,
  Smartphone,
  Stethoscope,
};

export default async function HomePage() {
  const [countries, benefits, partnerTools, hotUpdates, currencyRates] =
    await Promise.all([
      getCountries(),
      getMuchicardBenefits(),
      getPartnerTools(),
      getHotUpdates(),
      getCurrencyRates(),
    ]);

  const featuredTools = partnerTools.filter((t) => t.featuredOnHome);

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://muchiler-poc.vercel.app";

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

  return (
    <div className="space-y-8 sm:space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />

      {/* Hero Section */}
      <section className="relative bg-linear-to-bl from-primary via-primary-hover to-[var(--banner-to)] px-4 py-8 text-white sm:px-6 sm:py-12">
        <div className="mx-auto max-w-5xl space-y-5 text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold backdrop-blur text-balance">
            <Sparkles
              className="h-3.5 w-3.5 shrink-0 text-amber-300"
              aria-hidden="true"
            />
            <span>פורטל המטיילים המוביל בישראל • מעודכן ל-2026–2027</span>
          </div>

          <h1 className="text-2xl font-extrabold leading-tight sm:text-4xl text-balance">
            מוצ׳ילר: כל הטיול בדרום ומרכז אמריקה —{" "}
            <span className="text-amber-300">מהיר, מסודר וללא רעש</span>
          </h1>

          <p className="mx-auto max-w-2xl text-sm text-white/90 sm:text-base leading-relaxed">
            מדריכי עומק ל-27 מדינות, אינדקס חכם ל-800+ הטבות ואזהרות בטיחות של{" "}
            <strong>מוצ׳יקארד</strong>, אוטובוסים ב-MuchiBus ואטרקציות בעברית.
          </p>

          <HomeSearchTrigger countries={countries} benefits={benefits} />

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
            <Link
              href="/countries/peru"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-extrabold text-accent-foreground shadow-md hover:bg-accent-hover transition"
            >
              <span>🇵🇪 כניסה למדריך פרו המלא</span>
              <ArrowRight
                className="h-4 w-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/muchicard"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 text-sm font-bold text-white hover:bg-white/20 transition"
            >
              <CreditCard className="h-4 w-4" aria-hidden="true" />
              <span>אינדקס 800+ הטבות מוצ׳יקארד</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
        {/* Top Destinations Showcase (3x2 airy scenic bento grid) */}
        <section aria-labelledby="destinations-heading" className="space-y-4">
          <div className="flex items-end justify-between gap-2">
            <div>
              <h2
                id="destinations-heading"
                className="text-lg font-extrabold text-foreground sm:text-xl"
              >
                יעדים מובילים ביבשת
              </h2>
              <p className="text-xs text-muted-foreground sm:text-sm">
                מדריך פרו פעיל במלואו • שאר המדינות מחוברות לתצוגת היעד ולאינדקס ההטבות
              </p>
            </div>
            <Link
              href="/countries"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-primary hover:underline"
            >
              <span>כל 27 המדינות</span>
              <ArrowRight
                className="h-3.5 w-3.5 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {countries.map((country) => (
              <Link
                key={country.slug}
                href={`/countries/${country.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs hover:border-primary hover:shadow-md transition"
              >
                <DestinationCoverSvg
                  palette={country.heroPalette}
                  flag={country.flag}
                  badgeText={
                    country.isFullGuideReady
                      ? "מדריך מלא"
                      : `${country.benefitsCount}+ הטבות`
                  }
                  badgeVariant={country.isFullGuideReady ? "primary" : "outline"}
                />

                <div className="flex flex-1 flex-col justify-between p-4 space-y-2">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-extrabold text-foreground group-hover:text-primary transition">
                        {country.nameHe}
                      </h3>
                      <span className="text-[11px] font-semibold text-muted-foreground">
                        {country.regionLabel}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {country.highlights.slice(0, 3).join(" • ")}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 text-xs font-bold text-primary pt-1">
                    <span>
                      {country.isFullGuideReady
                        ? "לפתיחת המדריך המלא"
                        : `להמלצות והטבות ב${country.nameHe}`}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Silent Conversion Partner Ecosystem */}
        <section aria-labelledby="services-heading" className="space-y-4">
          <div className="flex items-end justify-between gap-2">
            <div className="space-y-1">
              <h2
                id="services-heading"
                className="text-lg font-extrabold text-foreground sm:text-xl"
              >
                שירותי החובה של מוצ׳ילר לדרך
              </h2>
              <p className="text-xs text-muted-foreground sm:text-sm">
                כל כלי הטיול וההנחות הרשמיות של מוצ׳ילר במקום אחד מסודר ונגיש מהנייד
              </p>
            </div>
            <Link
              href="/tools"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-primary hover:underline"
            >
              <span>לכל הכלים והקהילות</span>
              <ArrowRight
                className="h-3.5 w-3.5 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTools.map((tool) => {
              const Icon = ICON_MAP[tool.iconName] ?? Compass;
              const isExternal = tool.href.startsWith("http");

              return (
                <Card
                  key={tool.id}
                  className="flex flex-col justify-between p-4 space-y-3 hover:border-primary/60 transition"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <Badge variant="accent">{tool.badge}</Badge>
                    </div>

                    <h3 className="text-sm font-extrabold text-foreground sm:text-base">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {tool.tagline}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
                    {tool.couponCode && (
                      <CouponCopyButton
                        code={tool.couponCode}
                        className="justify-center"
                      />
                    )}

                    {isExternal ? (
                      <a
                        href={tool.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sm:ms-auto inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-primary px-3.5 text-xs font-bold text-primary-foreground hover:bg-primary-hover transition"
                      >
                        <span>מעבר לשירות</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={tool.href}
                        className="sm:ms-auto inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-primary px-3.5 text-xs font-bold text-primary-foreground hover:bg-primary-hover transition"
                      >
                        <span>לפרטים ומימוש</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        {/* MuchiCard Spotlight Banner — Theme-Aware Tokens */}
        <section aria-labelledby="muchicard-promo-heading">
          <div className="rounded-3xl bg-[linear-gradient(to_bottom_left,var(--banner-from),var(--banner-via),var(--banner-to))] p-5 text-white shadow-md sm:p-7">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8 space-y-2.5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-xs font-extrabold text-white backdrop-blur">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>מועדון ההנחות הרשמי • 0% עמלה מהעסקים</span>
                </div>
                <h2
                  id="muchicard-promo-heading"
                  className="text-xl font-extrabold sm:text-2xl text-balance"
                >
                  מוצ׳יקארד: חוסכים אלפי שקלים בהוסטלים, טרקים, השכרת רכב וכרטיסי יציאה
                </h2>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                  מעל 800 בתי עסק שנבחרו מהמלצות מטיילים בלבד — עכשיו באינדקס מובייל חדש עם{" "}
                  <strong>סינון לפי עיר, מתג &quot;מענה בעברית&quot; ואזהרות דיס-המלצה מהשטח</strong>.
                </p>
              </div>
              <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-2.5">
                <Link
                  href="/muchicard"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[var(--banner-cta)] px-4 text-sm font-extrabold text-[var(--banner-cta-foreground)] shadow-xs hover:opacity-95 transition"
                >
                  <span>סינון הטבות והצטרפות (149 ₪)</span>
                  <ArrowRight
                    className="h-4 w-4 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/muchicard?signup=1"
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-white/30 bg-white/10 px-4 text-xs font-bold text-white hover:bg-white/20 transition"
                >
                  הנפקת כרטיס VIP דיגיטלי עם סלפי
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Currency Calculator + Hot Field Updates */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <CurrencyCalculator rates={currencyRates} />
          </div>

          <section
            aria-labelledby="updates-heading"
            className="lg:col-span-5 space-y-3"
          >
            <div className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-accent" aria-hidden="true" />
              <h2
                id="updates-heading"
                className="text-base font-extrabold text-foreground"
              >
                עדכונים חמים מהשטח
              </h2>
            </div>

            <div className="space-y-2.5">
              {hotUpdates.map((upd) => (
                <Link
                  key={upd.id}
                  href={upd.href}
                  className="block rounded-2xl border border-border bg-card p-3.5 hover:border-primary transition space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant={
                        upd.tag === "חירום ובטיחות" ? "danger" : "secondary"
                      }
                    >
                      {upd.countryNameHe} • {upd.tag}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground">
                      {upd.dateLabel}
                    </span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-extrabold text-foreground">
                    {upd.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {upd.summary}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
