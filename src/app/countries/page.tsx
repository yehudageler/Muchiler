import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";
import { getAllLatamDestinations, getCountries } from "@/lib/data";

export const metadata: Metadata = {
  title: "מדריכי מדינות לדרום ומרכז אמריקה",
  description:
    "כל מדריכי המדינות של מוצ׳ילר למטיילים בדרום ומרכז אמריקה: פרו, ברזיל, ארגנטינה, קולומביה, מקסיקו, ניקרגואה ועוד 21 יעדים ביבשת.",
  alternates: {
    canonical: "/countries",
  },
};

const COUNTRY_PHOTO_MAP: Record<string, string> = {
  peru: "/images/country-peru.jpg",
  brazil: "/images/country-brazil.jpg",
  argentina: "/images/country-argentina.jpg",
  colombia: "/images/country-colombia.jpg",
  mexico: "/images/country-mexico.jpg",
  nicaragua: "/images/country-nicaragua.jpg",
};

function getCountryPhoto(slug: string): string {
  return COUNTRY_PHOTO_MAP[slug] ?? "/images/hero-andes.jpg";
}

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
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-6 sm:px-6 sm:py-10">
      <header className="space-y-2 border-b border-border pb-6">
        <span className="inline-block rounded-md bg-nature-soft px-2.5 py-1 text-xs font-semibold text-nature-soft-foreground">
          27 מדינות, איים וטריטוריות ביבשת
        </span>
        <h1 className="text-2xl font-extrabold leading-tight text-foreground sm:text-4xl text-balance">
          מדריכי המדינות של מוצ׳ילר
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          בחרו יעד לצפייה במסלולים, עונות מומלצות, אשרות כניסה והטבות מוצ׳יקארד.{" "}
          <strong className="font-semibold text-foreground">מדריך פרו</strong>{" "}
          זמין במתכונת המלאה (כל 16 נושאי המדריך בתוך 6 פרקים נוחים לנייד).
        </p>
      </header>

      {[
        { title: "דרום אמריקה — יעדים מרכזיים", items: southAmerica },
        { title: "מרכז אמריקה — יעדים מרכזיים", items: centralAmerica },
      ].map((group) => (
        <section key={group.title} className="space-y-5">
          <h2 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
            {group.title}
          </h2>
          <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((country) => (
              <article key={country.slug} className="group flex flex-col space-y-3">
                <Link
                  href={`/countries/${country.slug}`}
                  className="block overflow-hidden rounded-xl bg-muted aspect-[16/10]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getCountryPhoto(country.slug)}
                    alt={`${country.nameHe} — ${country.nameEn}`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between space-y-2.5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href={`/countries/${country.slug}`}
                        className="text-base font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-lg"
                      >
                        {country.nameHe}
                      </Link>
                      <span className="max-w-[65%] truncate rounded-md bg-nature-soft px-2 py-0.5 text-xs font-semibold text-nature-soft-foreground">
                        {country.isFullGuideReady
                          ? "מדריך מלא פעיל"
                          : country.bestSeason.split("•")[0].trim()}
                      </span>
                    </div>

                    <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {country.tagline}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1 text-xs font-bold">
                    <Link
                      href={`/countries/${country.slug}`}
                      className="inline-flex items-center gap-1 text-primary hover:underline"
                    >
                      <span>
                        {country.isFullGuideReady
                          ? "למדריך המלא של פרו"
                          : "פרטי היעד והמדריך"}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href={`/muchicard/${country.slug}`}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {country.benefitsCount}+ הטבות
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      {/* Additional LATAM & Caribbean destinations on restrained warm stone band */}
      <section
        aria-labelledby="more-countries-heading"
        className="space-y-4 rounded-xl border border-border bg-muted p-5 sm:p-6"
      >
        <div className="flex items-center gap-2">
          <Globe2 className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2
            id="more-countries-heading"
            className="text-lg font-bold text-foreground sm:text-xl"
          >
            יעדים נוספים ביבשת (מוצ׳ילר דרום ומרכז אמריקה)
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {additionalDestinations.map((dest) => (
            <Link
              key={dest.slug}
              href={`/countries/${dest.slug}`}
              className="flex flex-col rounded-lg border border-border bg-card px-3 py-2.5 transition-colors hover:border-primary"
            >
              <span className="truncate text-xs font-bold text-foreground">
                {dest.nameHe}
              </span>
              <span className="truncate text-[11px] text-muted-foreground">
                {dest.regionLabel}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
