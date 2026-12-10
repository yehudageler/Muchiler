"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, ChevronLeft } from "lucide-react";
import type { BenefitCategory, MuchicardBenefit } from "@/types/muchiler";
import { cn } from "@/lib/utils";
import { Bdi } from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/ui/page-header";
import { BusinessBenefitCard } from "@/components/ui/info-card";
import { BusinessDetailSheet } from "@/components/ui/business-detail-sheet";

interface MuchicardCountryClientProps {
  countrySlug: string;
  countryNameHe: string;
  benefits: MuchicardBenefit[];
  countryGuideHref: string;
}

const BASE_CATEGORIES: { id: "all" | BenefitCategory; label: string }[] = [
  { id: "all", label: "הכל" },
  { id: "hostels", label: "לינה" },
  { id: "attractions", label: "טרקים ואטרקציות" },
  { id: "transport", label: "תחבורה" },
];

function MuchicardCountrySearchParamsSync({
  onSync,
}: {
  onSync: (queryString: string) => void;
}) {
  const searchParams = useSearchParams();
  const qs = searchParams.toString();

  React.useEffect(() => {
    onSync(qs);
  }, [qs, onSync]);

  return null;
}

export function MuchicardCountryClient({
  countrySlug,
  countryNameHe,
  benefits,
  countryGuideHref,
}: MuchicardCountryClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [queryString, setQueryString] = React.useState("");
  const searchParams = React.useMemo(
    () => new URLSearchParams(queryString),
    [queryString]
  );

  const [searchOpen, setSearchOpen] = React.useState(false);
  const [selectedBenefit, setSelectedBenefit] =
    React.useState<MuchicardBenefit | null>(null);

  const hasCarnival = React.useMemo(
    () => benefits.some((b) => b.category === "carnival"),
    [benefits]
  );

  const categories = React.useMemo(
    () =>
      hasCarnival
        ? [...BASE_CATEGORIES, { id: "carnival" as const, label: "קרנבל" }]
        : BASE_CATEGORIES,
    [hasCarnival]
  );

  const rawCategory =
    searchParams.get("cat") || searchParams.get("category") || "all";
  const activeCategory: "all" | BenefitCategory = categories.some(
    (c) => c.id === rawCategory
  )
    ? (rawCategory as "all" | BenefitCategory)
    : "all";

  const availableCities = React.useMemo(
    () => Array.from(new Set(benefits.map((b) => b.city))),
    [benefits]
  );

  const rawCity = searchParams.get("city") || "all";
  const selectedCity = availableCities.includes(rawCity) ? rawCity : "all";
  const hebrewOnly = searchParams.get("he") === "1";
  const urlQuery = searchParams.get("q") ?? "";

  const [queryOverride, setQueryOverride] = React.useState<{
    urlValue: string;
    text: string;
  } | null>(null);
  const searchQuery =
    queryOverride && queryOverride.urlValue === urlQuery
      ? queryOverride.text
      : urlQuery;

  const updateSearchParams = React.useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(queryString);
      for (const [key, value] of Object.entries(updates)) {
        if (
          value === null ||
          value === "" ||
          value === "all" ||
          value === "0"
        ) {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      }
      const qs = params.toString();
      setQueryString(qs);
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, queryString, router]
  );

  const q = searchQuery.trim().toLowerCase();
  const filteredBenefits = React.useMemo(() => {
    return benefits.filter((b) => {
      if (selectedCity !== "all" && b.city !== selectedCity) return false;
      if (activeCategory !== "all" && b.category !== activeCategory) return false;
      if (
        hebrewOnly &&
        b.whatsappLang !== "he" &&
        b.secondaryWhatsappLang !== "he"
      ) {
        return false;
      }
      if (q) {
        const kosherMatch =
          b.isKosherFriendly && (q.includes("כשר") || q.includes("שבת"));
        if (
          !kosherMatch &&
          !b.nameHe.toLowerCase().includes(q) &&
          !b.nameEn.toLowerCase().includes(q) &&
          !b.city.toLowerCase().includes(q) &&
          !b.description.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [activeCategory, benefits, hebrewOnly, q, selectedCity]);

  const groupedByCity = React.useMemo(() => {
    if (selectedCity !== "all" || Boolean(q)) return null;
    const map = new Map<string, MuchicardBenefit[]>();
    for (const b of filteredBenefits) {
      const list = map.get(b.city);
      if (list) {
        list.push(b);
      } else {
        map.set(b.city, [b]);
      }
    }
    return Array.from(map.entries()).map(([city, items]) => ({ city, items }));
  }, [filteredBenefits, q, selectedCity]);

  const handleSearchChange = (val: string) => {
    if (val === "" && urlQuery !== "") {
      setQueryOverride(null);
      updateSearchParams({ q: null });
    } else {
      setQueryOverride({ urlValue: urlQuery, text: val });
    }
  };

  const handleClearFilters = () => {
    setQueryOverride(null);
    updateSearchParams({
      cat: null,
      category: null,
      city: null,
      he: null,
      q: null,
    });
  };

  const hasActiveFilters =
    activeCategory !== "all" ||
    selectedCity !== "all" ||
    hebrewOnly ||
    Boolean(q);

  return (
    <div className="bg-surface min-h-[70vh]">
      <React.Suspense fallback={null}>
        <MuchicardCountrySearchParamsSync onSync={setQueryString} />
      </React.Suspense>

      <PageHeader
        variant="muchicard-country"
        countrySlug={countrySlug}
        countryNameHe={countryNameHe}
        backHref="/muchicard"
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={(id) =>
          updateSearchParams({
            cat: id === "all" ? null : id,
            category: null,
          })
        }
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        searchOpen={searchOpen}
        onSearchToggle={() => {
          if (searchOpen && searchQuery) {
            handleSearchChange("");
          }
          setSearchOpen((prev) => !prev);
        }}
        countryGuideHref={countryGuideHref}
      />

      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-8 space-y-5">
        {/* Top Results Bar */}
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-heading text-base sm:text-lg font-bold text-heading whitespace-nowrap">
            <Bdi>{filteredBenefits.length}</Bdi> הטבות
            <span
              className={
                selectedCity !== "all"
                  ? "hidden sm:inline"
                  : "hidden min-[360px]:inline"
              }
            >
              {" "}
              ב{countryNameHe}
            </span>
          </h2>

          <div className="flex items-center gap-2 shrink-0">
            {availableCities.length > 1 && (
              <div className="relative">
                <select
                  aria-label="בחירת עיר"
                  value={selectedCity}
                  onChange={(e) =>
                    updateSearchParams({
                      city: e.target.value === "all" ? null : e.target.value,
                    })
                  }
                  className={cn(
                    "h-9 appearance-none [-webkit-appearance:none] bg-none rounded-lg border bg-card ps-2.5 pe-7 text-xs sm:text-sm font-semibold text-heading transition-colors cursor-pointer focus:border-primary focus:outline-none",
                    selectedCity !== "all"
                      ? "border-primary bg-primary-soft text-primary-soft-foreground"
                      : "border-card-edge hover:bg-surface-chip"
                  )}
                >
                  <option value="all">כל הערים</option>
                  {availableCities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute end-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
                />
              </div>
            )}

            <button
              type="button"
              role="switch"
              aria-checked={hebrewOnly}
              onClick={() => updateSearchParams({ he: hebrewOnly ? null : "1" })}
              className={cn(
                "h-9 px-2.5 sm:px-3 rounded-lg border text-xs sm:text-sm font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 active:scale-95 transition-all cursor-pointer",
                hebrewOnly
                  ? "bg-nature border-nature text-nature-foreground"
                  : "bg-card border-nature text-nature hover:bg-nature-soft"
              )}
            >
              <span aria-hidden="true">✓</span>
              <span>מענה בעברית</span>
            </button>
          </div>
        </div>

        {/* Benefits List */}
        {filteredBenefits.length === 0 ? (
          <div className="rounded-xl border border-card-edge bg-card p-6 sm:p-8 text-center space-y-3 shadow-card">
            <p className="font-heading text-base font-bold text-heading">
              לא נמצאו הטבות התואמות לסינון הנוכחי
            </p>
            <p className="text-sm text-muted-foreground">
              נסו להרחיב את הקטגוריה, לבחור כל הערים או לכבות את סינון העברית.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-primary-hover transition-colors cursor-pointer"
              >
                איפוס כל המסננים
              </button>
            )}
          </div>
        ) : groupedByCity ? (
          <div className="space-y-6">
            {groupedByCity.map((group) => (
              <section
                key={group.city}
                aria-label={group.city}
                className="space-y-2.5 sm:space-y-3"
              >
                <h3 className="font-heading text-sm sm:text-base font-bold text-heading text-start">
                  {group.city} · <Bdi>{group.items.length}</Bdi> הטבות
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  {group.items.map((benefit) => (
                    <BusinessBenefitCard
                      key={benefit.id}
                      benefit={benefit}
                      onSelect={setSelectedBenefit}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {filteredBenefits.map((benefit) => (
              <BusinessBenefitCard
                key={benefit.id}
                benefit={benefit}
                onSelect={setSelectedBenefit}
                showCity={selectedCity === "all"}
              />
            ))}
          </div>
        )}

        {/* Single Clean Booking.com Affiliate Card (separated from verified MuchiCard perks) */}
        <aside
          aria-label={`הזמנת לינה נוספת ב${countryNameHe}`}
          className="rounded-xl border border-card-edge bg-card p-4 sm:p-5 shadow-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        >
          <div className="space-y-1 text-start">
            <h3 className="font-heading text-sm sm:text-base font-bold text-heading">
              מחפשים עוד אפשרויות לינה ב{countryNameHe}?
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              השוואת הוסטלים ומלונות דרך <Bdi>Booking.com</Bdi> (הזמנה חיצונית
              ללא הנחת מוצ׳יקארד).
            </p>
          </div>
          <a
            href="https://www.booking.com/?aid=1902994"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-primary-soft px-4 text-sm font-bold text-primary hover:bg-primary/15 transition-colors whitespace-nowrap"
          >
            <span>
              השוואה ב-<Bdi>Booking</Bdi>
            </span>
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </aside>

        {/* Link to Full Country Guide */}
        <div className="pt-1 text-center sm:text-start">
          <Link
            href={countryGuideHref}
            className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
          >
            <span>למדריך המלא של {countryNameHe}</span>
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {selectedBenefit && (
        <BusinessDetailSheet
          benefit={selectedBenefit}
          onClose={() => setSelectedBenefit(null)}
        />
      )}
    </div>
  );
}
