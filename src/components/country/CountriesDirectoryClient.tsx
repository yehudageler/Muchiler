"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, MapPin, Search, X } from "lucide-react";
import type { CountrySummary, UnseededCountryMeta } from "@/types/muchiler";
import { Bdi } from "@/components/motion/MotionPrimitives";
import { getCountryImage } from "@/lib/country-images";
import { SectionBand, SectionHeading } from "@/components/ui/section-band";
import { CountryFlag } from "@/components/ui/country-flag";

type RegionFilter = "all" | "south-america" | "central-america";

interface CountriesDirectoryClientProps {
  countries: CountrySummary[];
  additionalDestinations: UnseededCountryMeta[];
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
  const photo = getCountryImage(country.slug, country.nameHe);

  return (
    <Link href={`/countries/${country.slug}`} className="group block text-start">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          placeholder="blur"
          quality={75}
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="space-y-0.5 pt-2 sm:pt-2.5">
        <h3 className="font-heading text-base font-bold leading-snug text-heading transition-colors group-hover:text-primary sm:text-lg">
          {country.nameHe}
        </h3>
        <p className="line-clamp-1 text-sm text-muted-foreground">
          {seasonLabel}
        </p>
        <p className="text-sm font-semibold text-primary">
          מעל <Bdi>{country.benefitsCount}</Bdi> הטבות
        </p>
      </div>
    </Link>
  );
}

export function CountriesDirectoryClient({
  countries,
  additionalDestinations,
}: CountriesDirectoryClientProps) {
  const [regionFilter, setRegionFilter] = React.useState<RegionFilter>("all");
  const [query, setQuery] = React.useState("");
  const [searchOpen, setSearchOpen] = React.useState(false);
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  const isMobileSearchVisible = searchOpen || query.length > 0;

  React.useEffect(() => {
    if (searchOpen) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [searchOpen]);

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
    { id: "central-america", label: "מרכז אמריקה", count: centralAmericaTotal },
  ];

  const handleMobileSearchToggle = () => {
    if (isMobileSearchVisible) {
      setQuery("");
      setSearchOpen(false);
    } else {
      setSearchOpen(true);
    }
  };

  const resetFilters = () => {
    setRegionFilter("all");
    setQuery("");
    setSearchOpen(false);
  };

  return (
    <>
      {/* Sticky Stitch Filter & Single-Search Bar */}
      <div className="sticky top-14 md:top-16 z-30 w-full border-y border-card-edge bg-background">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            {/* Region Filter Underline Tabs */}
            <div
              role="tablist"
              aria-label="סינון יעדים לפי אזור"
              className="flex min-w-0 items-center gap-4 overflow-x-auto no-scrollbar sm:gap-7"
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
                    className={`shrink-0 cursor-pointer whitespace-nowrap border-b-2 py-3 text-sm transition-colors md:py-3.5 ${
                      isActive
                        ? "border-primary font-bold text-primary"
                        : "border-transparent font-medium text-muted-foreground hover:text-heading"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1">
                      <span>{tab.label}</span>
                      <Bdi
                        className={
                          isActive
                            ? "text-xs text-primary/80"
                            : "text-xs text-muted-foreground"
                        }
                      >
                        ({tab.count})
                      </Bdi>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Search Toggle */}
            <button
              type="button"
              onClick={handleMobileSearchToggle}
              aria-label={
                isMobileSearchVisible ? "סגירת חיפוש" : "חיפוש מדינה או יעד"
              }
              aria-expanded={isMobileSearchVisible}
              className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors md:hidden ${
                isMobileSearchVisible
                  ? "bg-primary-soft text-primary"
                  : "text-heading hover:bg-surface"
              }`}
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Desktop Inline Search */}
            <div className="relative hidden h-9 w-64 shrink-0 items-center rounded-lg border border-card-edge bg-muted/60 transition-colors focus-within:border-primary focus-within:bg-background md:flex lg:w-72">
              <Search
                className="pointer-events-none absolute start-3 h-4 w-4 text-primary"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="חיפוש מדינה או יעד..."
                aria-label="חיפוש מדינה או יעד"
                className="h-full w-full appearance-none bg-transparent ps-9 pe-8 text-start text-sm text-heading placeholder:text-muted-foreground focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="ניקוי חיפוש"
                  className="absolute end-1.5 flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface hover:text-heading"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Collapsible Mobile Search Drawer */}
          {isMobileSearchVisible && (
            <div className="pb-2.5 md:hidden">
              <div className="relative flex h-10 items-center rounded-lg border border-card-edge bg-muted/60 transition-colors focus-within:border-primary focus-within:bg-background">
                <Search
                  className="pointer-events-none absolute start-3 h-4 w-4 text-primary"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="חיפוש מדינה או יעד (פרו, בוליביה...)"
                  aria-label="חיפוש מדינה או יעד"
                  className="h-full w-full appearance-none bg-transparent ps-9 pe-9 text-start text-sm text-heading placeholder:text-muted-foreground focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="ניקוי חיפוש"
                    className="absolute end-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface hover:text-heading"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area on White Canvas */}
      <div className="mx-auto max-w-6xl space-y-8 px-4 pt-4 pb-8 sm:space-y-12 sm:px-6 sm:pt-8 sm:pb-12">
        {/* Empty State */}
        {totalMatches === 0 && (
          <div className="space-y-3 rounded-xl border border-card-edge bg-surface px-6 py-10 text-center">
            <p className="font-heading text-base font-bold text-heading">
              לא נמצאו יעדים עבור &ldquo;{query}&rdquo;
            </p>
            <p className="text-sm text-muted-foreground">
              נסו לחפש שם מדינה בעברית או באנגלית, או אפסו את הסינון לצפייה בכל{" "}
              <Bdi>{totalCount}</Bdi> יעדי היבשת.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-10 cursor-pointer items-center rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover"
            >
              הצגת כל היעדים
            </button>
          </div>
        )}

        {/* South America — Above-the-Fold Flagship + 2-Column Mobile Grid */}
        {southAmericaMain.length > 0 && (
          <section className="space-y-4 sm:space-y-6" aria-labelledby="sa-main-heading">
            <div className="flex items-baseline justify-between gap-2">
              <h2
                id="sa-main-heading"
                className="font-heading text-lg font-bold leading-snug text-heading sm:text-2xl"
              >
                דרום אמריקה
              </h2>
              <span className="text-xs font-medium text-muted-foreground sm:text-sm">
                יעדים מרכזיים
              </span>
            </div>

            {peruFlagship && (() => {
              const peruPhoto = getCountryImage(
                peruFlagship.slug,
                peruFlagship.nameHe
              );
              return (
                <article className="group grid grid-cols-1 items-center gap-3.5 sm:gap-6 lg:grid-cols-12 lg:gap-8">
                  <Link
                    href={`/countries/${peruFlagship.slug}`}
                    className="relative block aspect-[16/9] overflow-hidden rounded-xl bg-surface sm:aspect-[21/10] lg:col-span-7 lg:aspect-[16/10]"
                  >
                    <Image
                      src={peruPhoto.src}
                      alt={peruPhoto.alt}
                      fill
                      preload
                      placeholder="blur"
                      quality={75}
                      sizes="(max-width: 1024px) 100vw, 660px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="flex flex-col justify-center space-y-2.5 text-start sm:space-y-3.5 lg:col-span-5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
                      <span className="font-semibold text-nature">
                        מדריך מלא פעיל
                      </span>
                      <span aria-hidden="true" className="text-muted-foreground">
                        ·
                      </span>
                      <span className="text-muted-foreground">
                        {getSeasonLabel(peruFlagship)}
                      </span>
                    </div>

                    <div className="space-y-1 sm:space-y-1.5">
                      <h3 className="font-heading text-xl font-extrabold leading-tight text-heading sm:text-3xl">
                        <Link
                          href={`/countries/${peruFlagship.slug}`}
                          className="transition-colors group-hover:text-primary"
                        >
                          {peruFlagship.nameHe}
                        </Link>
                      </h3>
                      <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {peruFlagship.tagline}
                      </p>
                    </div>

                    <ul className="hidden lg:grid lg:grid-cols-2 lg:gap-1.5">
                      {peruFlagship.highlights.slice(0, 4).map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-1.5 text-xs font-medium text-heading"
                        >
                          <MapPin
                            className="h-3.5 w-3.5 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-0.5">
                      <Link
                        href={`/countries/${peruFlagship.slug}`}
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover"
                      >
                        <span>למדריך המלא</span>
                        <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </Link>
                      <Link
                        href={`/muchicard/${peruFlagship.slug}`}
                        className="inline-flex min-h-10 items-center text-sm font-semibold text-primary hover:underline"
                      >
                        <span>
                          מעל <Bdi>{peruFlagship.benefitsCount}</Bdi> הטבות מוצ׳יקארד
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })()}

            {otherSouthAmerica.length > 0 && (
              <div
                className={`grid grid-cols-2 gap-x-3.5 gap-y-5 sm:gap-x-6 sm:gap-y-7 ${
                  otherSouthAmerica.length === 2
                    ? "md:grid-cols-2"
                    : "md:grid-cols-3"
                }`}
              >
                {otherSouthAmerica.map((country) => (
                  <CountryPhotoCard key={country.slug} country={country} />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Central America — Balanced 2-Column Grid */}
        {centralAmericaMain.length > 0 && (
          <section
            className={`space-y-4 sm:space-y-6 ${
              southAmericaMain.length > 0 ? "border-t border-card-edge pt-7 sm:pt-10" : ""
            }`}
            aria-labelledby="ca-main-heading"
          >
            <div className="flex items-baseline justify-between gap-2">
              <h2
                id="ca-main-heading"
                className="font-heading text-lg font-bold leading-snug text-heading sm:text-2xl"
              >
                מרכז אמריקה
              </h2>
              <span className="text-xs font-medium text-muted-foreground sm:text-sm">
                יעדים מרכזיים
              </span>
            </div>

            <div className="grid grid-cols-2 gap-x-3.5 gap-y-5 sm:gap-x-6 sm:gap-y-7">
              {centralAmericaMain.map((country) => (
                <CountryPhotoCard key={country.slug} country={country} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Full-Bleed Sky-Slate Band (#eaf2f8) for the 21 Additional Destinations */}
      {filteredAdditional.length > 0 && (
        <SectionBand surface="slate" ariaLabelledBy="more-countries-heading">
          <div className="space-y-6 sm:space-y-8">
            <SectionHeading
              id="more-countries-heading"
              title="יעדים נוספים ביבשת"
              subtitle="מידע שימושי, מוקדי עניין, קהילות וואטסאפ והטבות מוצ׳יקארד"
            />

            <div className="space-y-6 sm:space-y-8">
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
                  <div key={group.id} className="space-y-3">
                    <div className="flex items-center justify-between border-b border-card-edge pb-2">
                      <h3 className="font-heading text-sm font-bold text-heading sm:text-base">
                        {group.heading}
                      </h3>
                      <span className="text-xs font-medium text-muted-foreground">
                        <Bdi>{group.items.length}</Bdi> יעדים
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
                      {group.items.map((dest) => (
                        <Link
                          key={dest.slug}
                          href={`/countries/${dest.slug}`}
                          className="group flex items-center justify-between gap-2 rounded-xl border border-card-edge bg-card p-3 shadow-card transition-all hover:border-primary/50 hover:shadow-card-hover active:scale-[0.98] sm:px-4 sm:py-3.5"
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <CountryFlag slug={dest.slug} label={dest.nameHe} />
                            <span className="truncate font-heading text-sm font-bold text-heading transition-colors group-hover:text-primary sm:text-[15px]">
                              {dest.nameHe}
                            </span>
                          </div>
                          <ChevronLeft
                            className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:-translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </SectionBand>
      )}
    </>
  );
}
