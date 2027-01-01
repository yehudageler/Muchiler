"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Search, X } from "lucide-react";
import type { CountrySummary, UnseededCountryMeta } from "@/types/muchiler";
import { Bdi } from "@/components/motion/MotionPrimitives";
import { FeaturedCountryCard } from "@/components/country/FeaturedCountryCard";
import { getCountryImage } from "@/lib/country-images";
import { cn, normalizeSearchText } from "@/lib/utils";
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
  const q = normalizeSearchText(query);
  if (!q) return true;
  return fields.some((field) => {
    if (!field) return false;
    if (Array.isArray(field)) {
      return field.some((item) => normalizeSearchText(item).includes(q));
    }
    return normalizeSearchText(field).includes(q);
  });
}

function CountryPhotoCard({
  country,
  fullWidthMobile = false,
}: {
  country: CountrySummary;
  fullWidthMobile?: boolean;
}) {
  const seasonLabel = getSeasonLabel(country);
  const photo = getCountryImage(country.slug, country.nameHe);

  return (
    <Link
      href={`/countries/${country.slug}`}
      className={cn(
        "group block text-start",
        fullWidthMobile && "col-span-2 md:col-span-1"
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-xl bg-surface",
          fullWidthMobile ? "aspect-[16/9] md:aspect-[4/3]" : "aspect-[4/3]"
        )}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          placeholder="blur"
          quality={75}
          sizes={
            fullWidthMobile
              ? "(max-width: 767px) 100vw, 33vw"
              : "(max-width: 768px) 50vw, 33vw"
          }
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
        <p
          className={`text-sm ${
            country.isMuchiCardLive
              ? "font-semibold text-primary"
              : "font-medium text-muted-foreground"
          }`}
        >
          {country.isMuchiCardLive ? (
            <>
              מעל <Bdi>{country.benefitsCount}</Bdi> הטבות
            </>
          ) : (
            <>
              מעל <Bdi>{country.benefitsCount}</Bdi> במועדון
            </>
          )}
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
          <div className="flex flex-wrap items-center justify-between gap-2.5 md:flex-nowrap md:gap-3">
            {/* Region Filter Underline Tabs */}
            <div
              role="group"
              aria-label="סינון יעדים לפי אזור"
              className="flex min-w-0 flex-1 items-center gap-4 overflow-x-auto no-scrollbar sm:gap-7"
            >
              {regionTabs.map((tab) => {
                const isActive = regionFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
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
                            ? "text-sm text-primary/85"
                            : "text-sm text-muted-foreground"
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
              className={`flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors md:hidden ${
                isMobileSearchVisible
                  ? "bg-primary-soft text-primary"
                  : "text-heading hover:bg-surface"
              }`}
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Single Responsive Search Input */}
            <div
              className={
                isMobileSearchVisible
                  ? "basis-full pb-2.5 md:basis-auto md:pb-0"
                  : "hidden md:block shrink-0"
              }
            >
              <div className="relative flex h-11 w-full items-center rounded-lg border border-card-edge bg-muted/60 transition-colors focus-within:border-primary focus-within:bg-background md:h-9 md:w-64 lg:w-72">
                <Search
                  className="pointer-events-none absolute start-3 h-4 w-4 text-primary"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="חיפוש מדינה או יעד..."
                  aria-label="חיפוש מדינה או יעד"
                  className="h-full w-full appearance-none bg-transparent ps-9 pe-11 md:pe-8 text-start text-sm text-heading placeholder:text-muted-foreground focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="ניקוי חיפוש"
                    className="absolute end-0.5 md:end-1.5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface hover:text-heading md:h-6 md:w-6"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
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
              <span className="text-sm font-medium text-muted-foreground">
                יעדים מרכזיים
              </span>
            </div>

            {peruFlagship && (
              <FeaturedCountryCard
                country={peruFlagship}
                metaLine={getSeasonLabel(peruFlagship)}
                showHighlights
                preloadImage
              />
            )}

            {otherSouthAmerica.length > 0 && (
              <div
                className={`grid grid-cols-2 gap-x-3.5 gap-y-5 sm:gap-x-6 sm:gap-y-7 ${
                  otherSouthAmerica.length === 2
                    ? "md:grid-cols-2"
                    : "md:grid-cols-3"
                }`}
              >
                {otherSouthAmerica.map((country, idx) => (
                  <CountryPhotoCard
                    key={country.slug}
                    country={country}
                    fullWidthMobile={
                      otherSouthAmerica.length % 2 === 1 &&
                      idx === otherSouthAmerica.length - 1
                    }
                  />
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
              <span className="text-sm font-medium text-muted-foreground">
                יעדים מרכזיים
              </span>
            </div>

            <div className="grid grid-cols-2 gap-x-3.5 gap-y-5 sm:gap-x-6 sm:gap-y-7">
              {centralAmericaMain.map((country, idx) => (
                <CountryPhotoCard
                  key={country.slug}
                  country={country}
                  fullWidthMobile={
                    centralAmericaMain.length % 2 === 1 &&
                    idx === centralAmericaMain.length - 1
                  }
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Full-Bleed Warm-Stone Band (bg-surface #f6f5f1, border-card-edge #e4e0d6) for the 21 Additional Destinations */}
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
                      <span className="text-sm font-medium text-muted-foreground">
                        {group.items.length === 1 ? (
                          "יעד נוסף אחד"
                        ) : (
                          <>
                            עוד <Bdi>{group.items.length}</Bdi> יעדים
                          </>
                        )}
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
                            <span className="line-clamp-2 break-words font-heading text-sm font-bold leading-snug text-heading transition-colors group-hover:text-primary sm:text-[15px]">
                              {dest.nameHe}
                            </span>
                          </div>
                          <ChevronLeft
                            className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-0.5 group-hover:text-primary"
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
