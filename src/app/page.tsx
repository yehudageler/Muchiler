import Link from "next/link";
import {
  ArrowLeft,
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

  return (
    <div className="space-y-8 sm:space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-bl from-primary via-primary-hover to-slate-900 px-4 py-8 text-white sm:px-6 sm:py-12">
        <div className="mx-auto max-w-5xl space-y-5 text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            <span>הבית של המטיילים בדרום ומרכז אמריקה • מעודכן ל-2026–2027</span>
          </div>

          <h1 className="text-2xl font-extrabold leading-tight sm:text-4xl">
            כל הטיול הגדול בכף היד —{" "}
            <span className="text-amber-300">מהיר, מסודר וללא רעש</span>
          </h1>

          <p className="mx-auto max-w-2xl text-sm text-white/85 sm:text-base leading-relaxed">
            מדריכי עומק ל-27 מדינות, אינדקס חכם ל-800+ הטבות ואזהרות בטיחות של{" "}
            <strong>מוצ׳יקארד</strong>, אוטובוסים ב-MuchiBus ואטרקציות בעברית.
          </p>

          <HomeSearchTrigger countries={countries} benefits={benefits} />

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <Link
              href="/countries/peru"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-extrabold text-accent-foreground shadow-md hover:bg-accent-hover transition"
            >
              <span>🇵🇪 כניסה למדריך פרו המלא</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/muchicard"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 text-sm font-bold text-white hover:bg-white/20 transition"
            >
              <CreditCard className="h-4 w-4" aria-hidden="true" />
              <span>אינדקס 800+ הטבות מוצ׳יקארד</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
        {/* Top Destinations Showcase */}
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
                מדריך פרו פעיל במלואו להדגמה חיה • שאר המדינות מחוברות לתצוגת התבנית ולהטבות שלהן
              </p>
            </div>
            <Link
              href="/countries"
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline shrink-0"
            >
              <span>כל המדינות</span>
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {countries.map((country) => (
              <Link
                key={country.slug}
                href={`/countries/${country.slug}`}
                className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-3.5 shadow-xs hover:border-primary hover:shadow-md transition"
              >
                <div className="flex items-start justify-between gap-1">
                  <span className="text-2xl sm:text-3xl" aria-hidden="true">
                    {country.flag}
                  </span>
                  {country.isFullGuideReady ? (
                    <Badge variant="default" className="text-[10px] px-2">
                      מדריך מלא
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-[10px] px-2">
                      {country.benefitsCount}+ הטבות
                    </Badge>
                  )}
                </div>

                <div className="mt-3 space-y-0.5">
                  <h3 className="text-sm font-extrabold text-foreground group-hover:text-primary transition">
                    {country.nameHe}
                  </h3>
                  <p className="text-[11px] text-muted-foreground line-clamp-2">
                    {country.highlights.slice(0, 2).join(" • ")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Silent Conversion Partner Ecosystem (Replaces 19 flashing GIF banners!) */}
        <section aria-labelledby="services-heading" className="space-y-4">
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

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    {tool.couponCode && (
                      <CouponCopyButton code={tool.couponCode} />
                    )}

                    {isExternal ? (
                      <a
                        href={tool.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ms-auto inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground hover:bg-primary-hover transition"
                      >
                        <span>מעבר לשירות</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={tool.href}
                        className="ms-auto inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground hover:bg-primary-hover transition"
                      >
                        <span>לפרטים ומימוש</span>
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        {/* MuchiCard Spotlight Banner */}
        <section aria-labelledby="muchicard-promo-heading">
          <div className="rounded-3xl bg-gradient-to-l from-[#123d6b] via-[#1b5694] to-[#0f2f54] p-5 text-white shadow-md sm:p-7">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8 space-y-2.5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-0.5 text-xs font-extrabold text-slate-950">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>מועדון ההנחות הרשמי • 0% עמלה מהעסקים</span>
                </div>
                <h2
                  id="muchicard-promo-heading"
                  className="text-xl font-extrabold sm:text-2xl"
                >
                  מוצ׳יקארד: חוסכים אלפי שקלים בהוסטלים, טרקים, השכרת רכב וכרטיסי יציאה
                </h2>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  מעל 800 בתי עסק שנבחרו מהמלצות מטיילים בלבד — עכשיו באינדקס מובייל חדש עם{" "}
                  <strong>סינון לפי עיר, מתג &quot;מענה בעברית&quot; ואזהרות דיס-המלצה מהשטח</strong>.
                </p>
              </div>
              <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-2.5">
                <Link
                  href="/muchicard"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 text-sm font-extrabold text-slate-950 hover:bg-amber-300 transition"
                >
                  <span>סינון הטבות והצטרפות (149 ₪)</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/muchicard?signup=1"
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-white/30 bg-white/10 px-4 text-xs font-bold text-white hover:bg-white/20 transition"
                >
                  הדגמת הנפקת כרטיס VIP עם סלפי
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
