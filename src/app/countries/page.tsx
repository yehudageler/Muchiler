import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2 } from "lucide-react";
import { getAllLatamDestinations, getCountries } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { DestinationCoverSvg } from "@/components/home/DestinationCoverSvg";

export const metadata: Metadata = {
  title: "מדריכי מדינות לדרום ומרכז אמריקה",
  description:
    "כל מדריכי המדינות של מוצ׳ילר למטיילים בדרום ומרכז אמריקה: פרו, ברזיל, ארגנטינה, קולומביה, מקסיקו, ניקרגואה ועוד 21 יעדים ביבשת.",
  alternates: {
    canonical: "/countries",
  },
};

export default async function CountriesIndexPage() {
  const [countries, additionalDestinations] = await Promise.all([
    getCountries(),
    Promise.resolve(getAllLatamDestinations()),
  ]);

  const southAmerica = countries.filter((c) => c.region === "south-america");
  const centralAmerica = countries.filter(
    (c) => c.region === "central-america"
  );

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:px-6 sm:py-10">
      <div className="space-y-2">
        <Badge variant="secondary">27 מדינות, איים וטריטוריות ביבשת</Badge>
        <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl text-balance">
          מדריכי המדינות של מוצ׳ילר
        </h1>
        <p className="max-w-3xl text-sm text-muted-foreground leading-relaxed">
          בחרו יעד לצפייה במסלולים, עונות מומלצות, אשרות כניסה והטבות מוצ׳יקארד.{" "}
          <strong>מדריך פרו</strong> זמין במתכונת המלאה (כל 16 נושאי המדריך
          בתוך 6 פרקים נוחים לנייד).
        </p>
      </div>

      {[
        { title: "דרום אמריקה — יעדים מרכזיים", items: southAmerica },
        { title: "מרכז אמריקה — יעדים מרכזיים", items: centralAmerica },
      ].map((group) => (
        <section key={group.title} className="space-y-4">
          <h2 className="text-lg font-extrabold text-foreground">
            {group.title}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((country) => (
              <Card
                key={country.slug}
                className="flex flex-col overflow-hidden hover:border-primary transition"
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

                <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-extrabold text-foreground">
                        {country.nameHe}
                      </h3>
                      <span className="text-xs font-medium text-muted-foreground">
                        {country.nameEn}
                      </span>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {country.tagline}
                    </p>

                    <ul className="space-y-1 pt-1">
                      {country.highlights.slice(0, 3).map((hl) => (
                        <li
                          key={hl}
                          className="flex items-center gap-1.5 text-xs text-foreground"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-border">
                    <Link
                      href={`/countries/${country.slug}`}
                      className="flex-1 inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-primary px-3 text-xs font-bold text-primary-foreground hover:bg-primary-hover transition"
                    >
                      <span>
                        {country.isFullGuideReady
                          ? "למדריך המלא של פרו"
                          : "פרטי היעד"}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href={`/muchicard?country=${country.slug}`}
                      className="inline-flex h-9 items-center justify-center rounded-xl border border-border bg-muted/60 px-3 text-xs font-bold text-foreground hover:bg-muted transition"
                    >
                      הטבות ב{country.nameHe}
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      ))}

      {/* Additional 13 LATAM & Caribbean destinations */}
      <section aria-labelledby="more-countries-heading" className="space-y-3">
        <div className="flex items-center gap-2">
          <Globe2 className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2
            id="more-countries-heading"
            className="text-lg font-extrabold text-foreground"
          >
            יעדים נוספים ביבשת (מוצ׳ילר דרום ומרכז אמריקה)
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {additionalDestinations.map((dest) => (
            <Link
              key={dest.slug}
              href={`/countries/${dest.slug}`}
              className="flex items-center gap-2 rounded-2xl border border-border bg-card p-3 hover:border-primary transition"
            >
              <span className="text-2xl" aria-hidden="true">
                {dest.flag}
              </span>
              <div className="min-w-0">
                <div className="truncate text-xs font-extrabold text-foreground">
                  {dest.nameHe}
                </div>
                <div className="truncate text-[10px] text-muted-foreground">
                  {dest.regionLabel}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
