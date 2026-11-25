import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { getCountries } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "מדריכי מדינות לדרום ומרכז אמריקה",
  description:
    "כל מדריכי המדינות של מוצ׳ילר למטיילים בדרום ומרכז אמריקה: פרו, ברזיל, ארגנטינה, קולומביה, מקסיקו, ניקרגואה ועוד.",
};

export default async function CountriesIndexPage() {
  const countries = await getCountries();

  const southAmerica = countries.filter((c) => c.region === "south-america");
  const centralAmerica = countries.filter(
    (c) => c.region === "central-america"
  );

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:px-6 sm:py-10">
      <div className="space-y-2">
        <Badge variant="secondary">27 מדינות, איים וטריטוריות בתבנית אחידה</Badge>
        <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">
          מדריכי המדינות של מוצ׳ילר
        </h1>
        <p className="max-w-3xl text-sm text-muted-foreground leading-relaxed">
          בגרסת ה-POC שלפניך <strong>מדריך פרו</strong> בנוי בעומק מלא (כל 16 פרקי
          התוכן המקוריים מחולקים ל-6 פרקי-על נוחים למובייל). שאר המדינות מציגות
          תצוגת יעד מקדימה ומחוברות לאינדקס ההטבות החי של מוצ׳יקארד.
        </p>
      </div>

      {[
        { title: "דרום אמריקה", items: southAmerica },
        { title: "מרכז אמריקה והקריביים", items: centralAmerica },
      ].map((group) => (
        <section key={group.title} className="space-y-4">
          <h2 className="text-lg font-extrabold text-foreground">
            {group.title}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((country) => (
              <Card
                key={country.slug}
                className="flex flex-col justify-between p-5 space-y-4 hover:border-primary transition"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-3xl" aria-hidden="true">
                        {country.flag}
                      </span>
                      <div>
                        <h3 className="text-base font-extrabold text-foreground">
                          {country.nameHe}
                        </h3>
                        <div className="text-[11px] text-muted-foreground font-mono">
                          301 ← {country.legacyUrl}
                        </div>
                      </div>
                    </div>

                    {country.isFullGuideReady ? (
                      <Badge variant="default">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        <span>מדריך מלא</span>
                      </Badge>
                    ) : (
                      <Badge variant="accent">
                        {country.benefitsCount}+ הטבות
                      </Badge>
                    )}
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

                <div className="flex items-center gap-2 pt-2 border-t border-border">
                  <Link
                    href={`/countries/${country.slug}`}
                    className="flex-1 inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-primary px-3 text-xs font-bold text-primary-foreground hover:bg-primary-hover transition"
                  >
                    <span>
                      {country.isFullGuideReady
                        ? "למדריך המלא של פרו"
                        : "תצוגת יעד"}
                    </span>
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/muchicard?country=${country.slug}`}
                    className="inline-flex h-9 items-center justify-center rounded-xl border border-border bg-muted/60 px-3 text-xs font-bold text-foreground hover:bg-muted transition"
                  >
                    הטבות ב{country.nameHe}
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
