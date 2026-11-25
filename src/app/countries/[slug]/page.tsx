import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Coins,
  CreditCard,
  FileCheck2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { getCountries, getCountryBySlug } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PeruGuideInteractive } from "@/components/country/PeruGuideInteractive";

interface CountryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const countries = await getCountries();
  return countries.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: CountryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const country = await getCountryBySlug(slug);

  if (!country) {
    return {
      title: "מדריך יעד בדרום ומרכז אמריקה",
    };
  }

  return {
    title: `${country.nameHe} — מפה, מסלולים, מזג אוויר, ערים והמלצות לינה`,
    description: country.tagline,
  };
}

export default async function CountryPage({ params }: CountryPageProps) {
  const { slug } = await params;
  const country = await getCountryBySlug(slug);

  // Graceful fallback even if someone types an unlisted country slug like /countries/chile (Zero 404!)
  if (!country) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center space-y-5">
        <Badge variant="accent">תצוגת הדגמה (POC)</Badge>
        <h1 className="text-2xl font-extrabold text-foreground">
          תבנית המדינה מוכנה לייבוא אוטומטי ממסד הנתונים
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          בגרסת ה-POC שלפניך בנינו את <strong>מדריך פרו</strong> בעומק מלא כדי
          להדגים את חוויית הקריאה במובייל. בגרסה המלאה כל 27 המדינות ייטענו אוטומטית
          לאותה תבנית מתוך Supabase.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/countries/peru"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-extrabold text-primary-foreground"
          >
            <span>🇵🇪 עבור להדגמה המלאה של עמוד פרו</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/muchicard"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-bold text-foreground"
          >
            לסינון הטבות מוצ׳יקארד
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Country Hero Banner */}
      <section
        className={`bg-gradient-to-bl ${country.heroGradient} px-4 py-7 text-white sm:px-6 sm:py-10`}
      >
        <div className="mx-auto max-w-5xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur">
              <span>{country.regionLabel}</span>
              <span>•</span>
              <span dir="ltr" className="font-mono text-[11px] opacity-90">
                301 Redirect: {country.legacyUrl}
              </span>
            </div>

            <Link
              href={`/muchicard?country=${country.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold text-slate-950 hover:bg-amber-300 transition"
            >
              <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{country.benefitsCount}+ הנחות מוצ׳יקארד ב{country.nameHe}</span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-4xl sm:text-5xl" aria-hidden="true">
              {country.flag}
            </span>
            <div>
              <h1 className="text-2xl font-extrabold sm:text-4xl">
                המדריך המלא ל{country.nameHe}
              </h1>
              <p className="mt-1 max-w-3xl text-xs sm:text-sm text-white/90 leading-relaxed">
                {country.tagline}
              </p>
            </div>
          </div>

          {/* Quick Facts Pills */}
          <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/10 p-3 backdrop-blur">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-200">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>עונה מומלצת</span>
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                {country.bestSeason}
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 p-3 backdrop-blur">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-200">
                <Coins className="h-3.5 w-3.5" aria-hidden="true" />
                <span>מטבע וכספומטים</span>
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                {country.currencyName} ({country.currencyCode})
                {country.zeroFeeAtms &&
                  ` • ללא עמלה: ${country.zeroFeeAtms.join(", ")}`}
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 p-3 backdrop-blur">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-200">
                <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>אשרות וכניסה</span>
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                {country.visaSummary}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={country.whatsappGroupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-whatsapp px-4 text-xs font-extrabold text-white hover:bg-whatsapp-hover transition"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>הצטרפות לקבוצות הוואטסאפ של {country.nameHe}</span>
            </a>
            <Link
              href={`/muchicard?country=${country.slug}`}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 text-xs font-bold text-white hover:bg-white/20 transition"
            >
              <span>הוסטלים ואטרקציות מומלצים ב{country.nameHe}</span>
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {country.isFullGuideReady ? (
          <PeruGuideInteractive chapters={country.chapters} />
        ) : (
          <Card className="p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>תצוגה מקדימה לדמו (POC)</span>
              </Badge>
              <Badge variant="secondary">
                הפניית 301 מוגדרת מ-{country.legacyUrl}
              </Badge>
            </div>

            <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
              תבנית המדינה מוכנה — כך ייטען אוטומטית גם המדריך המלא של{" "}
              {country.nameHe}
            </h2>

            <p className="text-sm text-muted-foreground leading-relaxed">
              באתר המלא איננו בונים עיצוב נפרד לכל מדינה: סקריפט ההסבה קורא את
              מאמרי {country.nameHe} הקיימים מתוך מערכת ה-Joomla שלכם ומזרים אותם
              אוטומטית לתבנית המובייל המהירה שבנינו עבור <strong>פרו</strong> (עם
              סרגל העוגנים הצף והאקורדיונים המתקפלים).
            </p>

            <div className="rounded-2xl bg-muted/60 p-4 space-y-2">
              <div className="text-xs font-extrabold text-foreground">
                מוקדי העניין המרכזיים במדריך {country.nameHe}:
              </div>
              <div className="flex flex-wrap gap-2">
                {country.highlights.map((item) => (
                  <Badge key={item} variant="outline" className="bg-card py-1">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/countries/peru"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-extrabold text-primary-foreground hover:bg-primary-hover transition"
              >
                <span>🇵🇪 צפה בהדגמה המלאה של מדריך פרו</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href={`/muchicard?country=${country.slug}`}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-extrabold text-accent-foreground hover:bg-accent-hover transition"
              >
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                <span>צפה בהטבות האמיתיות של {country.nameHe} במוצ׳יקארד!</span>
              </Link>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
