"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Globe2, MapPin, Search, X } from "lucide-react";
import type { CountrySummary, UnseededCountryMeta } from "@/types/muchiler";
import {
  Bdi,
  FadeInSection,
  SPRING_SNAPPY,
} from "@/components/motion/MotionPrimitives";

type RegionFilter = "all" | "south-america" | "central-america";

interface CountriesDirectoryClientProps {
  countries: CountrySummary[];
  additionalDestinations: UnseededCountryMeta[];
}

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

function getSeasonLabel(country: CountrySummary): string {
  return country.shortSeason ?? country.bestSeason.split("•")[0].trim();
}

function matchesQuery(
  query: string,
  fields: Array<string | string[] | undefined>
): boolean {
  if (!query) return true;
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return fields.some((field) => {
    if (!field) return false;
    if (Array.isArray(field)) {
      return field.some((item) => item.toLowerCase().includes(q));
    }
    return field.toLowerCase().includes(q);
  });
}

function CountryPhotoCard({ country }: { country: CountrySummary }) {
  const seasonLabel = getSeasonLabel(country);

  return (
    <article className="group flex flex-col space-y-3">
      <Link
        href={`/countries/${country.slug}`}
        className="block aspect-[16/10] overflow-hidden rounded-xl bg-muted"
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
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link
              href={`/countries/${country.slug}`}
              className="text-base font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-lg"
            >
              {country.nameHe}
            </Link>
            <span className="shrink-0 whitespace-nowrap rounded-md bg-nature-soft px-2 py-0.5 text-xs font-semibold text-nature-soft-foreground">
              {country.isFullGuideReady ? "מדריך מלא פעיל" : seasonLabel}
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
            <Bdi>{country.benefitsCount}+</Bdi> הטבות
          </Link>
        </div>
      </div>
    </article>
  );
}

export function CountriesDirectoryClient({
  countries,
  additionalDestinations,
}: CountriesDirectoryClientProps) {
  const [regionFilter, setRegionFilter] = React.useState<RegionFilter>("all");
  const [query, setQuery] = React.useState("");

  const totalCount = countries.length + additionalDestinations.length;
  const southAmericaTotal =
    countries.filter((c) => c.region === "south-america").length +
    additionalDestinations.filter((d) => d.region === "south-america").length;
  const centralAmericaTotal =
    countries.filter((c) => c.region === "central-america").length +
    additionalDestinations.filter((d) => d.region === "central-america").length;

  const filteredCountries = React.useMemo(() => {
    return countries.filter((c) => {
      if (regionFilter !== "all" && c.region !== regionFilter) return false;
      return matchesQuery(query, [
        c.nameHe,
        c.nameEn,
        c.regionLabel,
        c.tagline,
        c.highlights,
      ]);
    });
  }, [countries, regionFilter, query]);

  const filteredAdditional = React.useMemo(() => {
    return additionalDestinations.filter((d) => {
      if (regionFilter !== "all" && d.region !== regionFilter) return false;
      return matchesQuery(query, [
        d.nameHe,
        d.nameEn,
        d.regionLabel,
        d.tagline,
        d.highlights,
      ]);
    });
  }, [additionalDestinations, regionFilter, query]);

  const southAmericaMain = filteredCountries.filter(
    (c) => c.region === "south-america"
  );
  const centralAmericaMain = filteredCountries.filter(
    (c) => c.region === "central-america"
  );

  const peruFlagship = southAmericaMain.find((c) => c.slug === "peru");
  const otherSouthAmerica = southAmericaMain.filter((c) => c.slug !== "peru");

  const additionalSouthAmerica = filteredAdditional.filter(
    (d) => d.region === "south-america"
  );
  const additionalCentralAmerica = filteredAdditional.filter(
    (d) => d.region === "central-america"
  );

  const totalMatches = filteredCountries.length + filteredAdditional.length;

  const regionTabs: { id: RegionFilter; label: string; count: number }[] = [
    { id: "all", label: "הכל", count: totalCount },
    { id: "south-america", label: "דרום אמריקה", count: southAmericaTotal },
    {
      id: "central-america",
      label: "מרכז אמריקה והקריביים",
      count: centralAmericaTotal,
    },
  ];

  const resetFilters = () => {
    setRegionFilter("all");
    setQuery("");
  };

  return (
    <div className="space-y-10 pb-6 sm:space-y-12">
      {/* Header + Interactive Region Filter & Search */}
      <div className="mx-auto max-w-6xl space-y-6 px-4 pt-6 sm:px-6 sm:pt-10">
        <header className="space-y-2.5">
          <span className="inline-block rounded-md bg-nature-soft px-2.5 py-1 text-xs font-semibold text-nature-soft-foreground">
            <Bdi>{totalCount}</Bdi> מדינות, איים וטריטוריות ביבשת
          </span>
          <h1 className="text-balance text-2xl font-extrabold leading-tight text-foreground sm:text-4xl">
            מדריכי המדינות של מוצ׳ילר
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            בחרו יעד לצפייה במסלולים, עונות מומלצות, אשרות כניסה והטבות
            מוצ׳יקארד.{" "}
            <strong className="font-semibold text-foreground">מדריך פרו</strong>{" "}
            זמין במתכונת המלאה עם כל הפרקים הרציפים המותאמים לשטח ולנייד.
          </p>
        </header>

        <div className="flex flex-col gap-3 border-b border-border pb-6 md:flex-row md:items-center md:justify-between">
          {/* Animated Region Filter Tabs */}
          <div
            role="tablist"
            aria-label="סינון יעדים לפי אזור"
            className="scroll-fade-end flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5"
          >
            {regionTabs.map((tab) => {
              const isActive = regionFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setRegionFilter(tab.id)}
                  className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                    isActive
                      ? "text-primary-foreground"
                      : "bg-muted text-foreground hover:bg-border/60"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="countries-region-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-lg bg-primary"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{tab.label}</span>
                    <Bdi
                      className={
                        isActive
                          ? "text-primary-foreground/85"
                          : "text-muted-foreground"
                      }
                    >
                      ({tab.count})
                    </Bdi>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Country Search */}
          <div className="relative w-full md:w-72 lg:w-80">
            <Search
              className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="חיפוש מדינה או יעד (פרו, בוליביה...)"
              aria-label="חיפוש מדינה או יעד"
              className="h-10 w-full rounded-lg border border-border bg-card ps-9 pe-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="ניקוי חיפוש"
                className="absolute end-2 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Empty State */}
        {totalMatches === 0 && (
          <div className="rounded-xl border border-border bg-muted px-6 py-10 text-center space-y-3">
            <p className="text-base font-bold text-foreground">
              לא נמצאו יעדים עבור &ldquo;{query}&rdquo;
            </p>
            <p className="text-sm text-muted-foreground">
              נסו לחפש שם מדינה בעברית או באנגלית, או אפסו את הסינון לצפייה בכל{" "}
              <Bdi>{totalCount}</Bdi> יעדי היבשת.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-10 cursor-pointer items-center rounded-lg bg-primary px-4 text-xs font-bold text-primary-foreground transition hover:bg-primary-hover"
            >
              הצג את כל היעדים
            </button>
          </div>
        )}

        {/* South America — Zero-Orphan Layout: Peru Flagship Spotlight + Balanced 3-Column Row */}
        {southAmericaMain.length > 0 && (
          <section className="space-y-6" aria-labelledby="sa-main-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id="sa-main-heading"
                className="text-xl font-bold leading-snug text-foreground sm:text-2xl"
              >
                דרום אמריקה — יעדים מרכזיים
              </h2>
              <span className="text-xs font-medium text-muted-foreground">
                המדריכים המבוקשים ביותר ביבשת
              </span>
            </div>

            {/* Wide Flagship Horizontal Spotlight for Peru */}
            {peruFlagship && (
              <FadeInSection>
                <article className="group grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
                  <Link
                    href={`/countries/${peruFlagship.slug}`}
                    className="block aspect-[16/10] overflow-hidden rounded-xl bg-muted lg:col-span-7"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getCountryPhoto(peruFlagship.slug)}
                      alt={`${peruFlagship.nameHe} — ${peruFlagship.nameEn}`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="flex flex-col justify-center space-y-4 lg:col-span-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="whitespace-nowrap rounded-md bg-nature-soft px-2.5 py-1 text-xs font-semibold text-nature-soft-foreground">
                        מדריך מלא פעיל · 6 פרקים
                      </span>
                      <span className="whitespace-nowrap rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                        {getSeasonLabel(peruFlagship)}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <Link
                        href={`/countries/${peruFlagship.slug}`}
                        className="inline-block text-2xl font-extrabold leading-tight text-foreground transition-colors group-hover:text-primary sm:text-3xl"
                      >
                        {peruFlagship.nameHe}
                      </Link>
                      <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {peruFlagship.tagline}
                      </p>
                    </div>

                    <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {peruFlagship.highlights.slice(0, 4).map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-1.5 text-xs font-medium text-foreground"
                        >
                          <MapPin
                            className="h-3.5 w-3.5 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Link
                        href={`/countries/${peruFlagship.slug}`}
                        className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-xs font-bold text-primary-foreground transition hover:bg-primary-hover"
                      >
                        <span>למדריך המלא של פרו</span>
                        <ArrowRight
                          className="h-4 w-4 rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </Link>
                      <Link
                        href={`/muchicard/${peruFlagship.slug}`}
                        className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-4 text-xs font-bold text-foreground transition hover:bg-muted"
                      >
                        <span>
                          <Bdi>{peruFlagship.benefitsCount}+</Bdi> הטבות
                          מוצ׳יקארד
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              </FadeInSection>
            )}

            {/* Balanced 3-Column Row for Brazil, Argentina, Colombia (Zero Orphan!) */}
            {otherSouthAmerica.length > 0 && (
              <div
                className={`grid grid-cols-1 gap-x-6 gap-y-8 ${
                  otherSouthAmerica.length === 2
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-3"
                }`}
              >
                {otherSouthAmerica.map((country) => (
                  <CountryPhotoCard key={country.slug} country={country} />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Central America — Balanced 2-Column Grid (Zero Empty 3rd Column!) */}
        {centralAmericaMain.length > 0 && (
          <section
            className={`space-y-6 ${
              southAmericaMain.length > 0 ? "border-t border-border pt-10" : ""
            }`}
            aria-labelledby="ca-main-heading"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id="ca-main-heading"
                className="text-xl font-bold leading-snug text-foreground sm:text-2xl"
              >
                מרכז אמריקה — יעדים מרכזיים
              </h2>
              <span className="text-xs font-medium text-muted-foreground">
                חופי גלישה, סנוטות והרי געש
              </span>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
              {centralAmericaMain.map((country) => (
                <CountryPhotoCard key={country.slug} country={country} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Full-Bleed Warm Stone Band for the 21 Additional Destinations (No Box-Inside-Box!) */}
      {filteredAdditional.length > 0 && (
        <section
          aria-labelledby="more-countries-heading"
          className="border-y border-border bg-muted py-10 sm:py-14"
        >
          <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Globe2
                  className="h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <h2
                  id="more-countries-heading"
                  className="text-xl font-bold leading-snug text-foreground sm:text-2xl"
                >
                  יעדים נוספים ביבשת (<Bdi>{filteredAdditional.length}</Bdi>)
                </h2>
              </div>
              <p className="text-xs font-medium text-muted-foreground">
                לחצו על כל יעד לצפייה במוקדי העניין, קהילות הוואטסאפ וההטבות
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  id: "additional-sa",
                  heading: "דרום אמריקה",
                  items: additionalSouthAmerica,
                },
                {
                  id: "additional-ca",
                  heading: "מרכז אמריקה והקריביים",
                  items: additionalCentralAmerica,
                },
              ]
                .filter((group) => group.items.length > 0)
                .map((group) => (
                  <div key={group.id} className="space-y-3.5">
                    <div className="flex items-center justify-between border-b border-border pb-2">
                      <h3 className="text-sm font-bold text-foreground sm:text-base">
                        {group.heading}
                      </h3>
                      <span className="text-xs font-medium text-muted-foreground">
                        <Bdi>{group.items.length}</Bdi> יעדים
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {group.items.map((dest) => (
                        <Link
                          key={dest.slug}
                          href={`/countries/${dest.slug}`}
                          className="group flex flex-col justify-between gap-1 rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:border-primary/60"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                              {dest.nameHe}
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-0.5 group-hover:text-primary rtl:rotate-180"
                              aria-hidden="true"
                            />
                          </div>
                          <span className="line-clamp-1 text-xs text-muted-foreground">
                            {dest.tagline ?? dest.regionLabel}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
