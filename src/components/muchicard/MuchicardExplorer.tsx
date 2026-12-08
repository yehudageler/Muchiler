"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import {
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  CreditCard,
  Languages,
  MapPin,
  MessageCircle,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import type {
  BenefitCategory,
  MuchicardBenefit,
  WhatsAppLanguage,
} from "@/types/muchiler";
import { MUCHICARD_FAQ_ITEMS } from "@/data/muchicard";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Bdi, EASE_OUT } from "@/components/motion/MotionPrimitives";
import { MuchicardSignupModal } from "@/components/muchicard/MuchicardSignupModal";

interface MuchicardExplorerProps {
  benefits: MuchicardBenefit[];
  initialCountry?: string;
  routeMode?: "query" | "path";
  countryGuideHref?: string;
}

const COUNTRY_FILTERS = [
  { slug: "all", label: "כל המדינות" },
  { slug: "peru", label: "פרו" },
  { slug: "colombia", label: "קולומביה" },
  { slug: "argentina", label: "ארגנטינה" },
  { slug: "brazil", label: "ברזיל" },
  { slug: "mexico", label: "מקסיקו" },
  { slug: "nicaragua", label: "ניקרגואה" },
];

const CATEGORY_FILTERS: { id: "all" | BenefitCategory; label: string }[] = [
  { id: "all", label: "כל הקטגוריות" },
  { id: "hostels", label: "לינה והוסטלים" },
  { id: "attractions", label: "אטרקציות וטרקים" },
  { id: "transport", label: "תחבורה ורכב" },
  { id: "carnival", label: "קרנבל" },
];

const WHATSAPP_LANG_LABELS: Record<WhatsAppLanguage, string> = {
  he: "עברית",
  en: "אנגלית",
  es: "ספרדית",
};

function MuchicardSearchParamsSync({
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

export function MuchicardExplorer({
  benefits,
  initialCountry = "all",
  routeMode = "query",
  countryGuideHref,
}: MuchicardExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [queryString, setQueryString] = React.useState("");
  const searchParams = React.useMemo(
    () => new URLSearchParams(queryString),
    [queryString]
  );

  // Derive filter & modal states directly from props + URL searchParams (zero setState in useEffect!)
  const rawCountry =
    routeMode === "path"
      ? initialCountry
      : searchParams.get("country") || initialCountry;
  const selectedCountry = COUNTRY_FILTERS.some((c) => c.slug === rawCountry)
    ? rawCountry
    : "all";
  const selectedCountryObj = COUNTRY_FILTERS.find(
    (c) => c.slug === selectedCountry
  );

  const rawCategory =
    searchParams.get("cat") || searchParams.get("category") || "all";
  const selectedCategory: "all" | BenefitCategory = CATEGORY_FILTERS.some(
    (cat) => cat.id === rawCategory
  )
    ? (rawCategory as "all" | BenefitCategory)
    : "all";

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

  const [manualModalMode, setManualModalMode] = React.useState<
    "new" | "renew" | null
  >(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);
  const [chipsHidden, setChipsHidden] = React.useState(false);
  const lastScrollY = React.useRef(0);

  React.useEffect(() => {
    lastScrollY.current = window.scrollY;
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;
      lastScrollY.current = currentY;

      if (
        mobileFiltersOpen ||
        reducedMotionQuery.matches ||
        window.innerWidth >= 768
      ) {
        setChipsHidden(false);
        return;
      }

      if (currentY <= 80) {
        setChipsHidden(false);
      } else if (currentY > 120 && delta > 6) {
        setChipsHidden(true);
      } else if (delta < -4) {
        setChipsHidden(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileFiltersOpen]);

  const isChipsHidden = chipsHidden && !mobileFiltersOpen;

  const urlModalMode: "new" | "renew" | null =
    searchParams.get("renew") === "1"
      ? "renew"
      : searchParams.get("join") === "1" || searchParams.get("signup") === "1"
      ? "new"
      : null;
  const activeModalMode = manualModalMode ?? urlModalMode;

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
    [pathname, router, queryString]
  );

  const handleCloseModal = React.useCallback(() => {
    setManualModalMode(null);
    if (
      searchParams.has("signup") ||
      searchParams.has("join") ||
      searchParams.has("renew")
    ) {
      updateSearchParams({ signup: null, join: null, renew: null });
    }
  }, [searchParams, updateSearchParams]);

  // Dynamic cities for the chosen country
  const availableCities = React.useMemo(() => {
    const pool =
      selectedCountry === "all"
        ? benefits
        : benefits.filter((b) => b.countrySlug === selectedCountry);
    return Array.from(new Set(pool.map((b) => b.city)));
  }, [benefits, selectedCountry]);

  const rawCity = searchParams.get("city") || "all";
  const selectedCity = availableCities.includes(rawCity) ? rawCity : "all";
  const showCityRow = selectedCountry !== "all" && availableCities.length > 1;

  const q = searchQuery.trim().toLowerCase();

  const filteredBenefits = React.useMemo(() => {
    return benefits.filter((b) => {
      if (selectedCountry !== "all" && b.countrySlug !== selectedCountry) {
        return false;
      }
      if (selectedCity !== "all" && b.city !== selectedCity) {
        return false;
      }
      if (selectedCategory !== "all" && b.category !== selectedCategory) {
        return false;
      }
      if (
        hebrewOnly &&
        b.whatsappLang !== "he" &&
        b.secondaryWhatsappLang !== "he"
      ) {
        return false;
      }
      if (
        q &&
        !b.nameHe.toLowerCase().includes(q) &&
        !b.nameEn.toLowerCase().includes(q) &&
        !b.city.toLowerCase().includes(q) &&
        !b.countryNameHe.toLowerCase().includes(q) &&
        !b.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [
    benefits,
    selectedCountry,
    selectedCity,
    selectedCategory,
    hebrewOnly,
    q,
  ]);

  const mobileFilterActiveCount =
    (selectedCategory !== "all" ? 1 : 0) + (selectedCity !== "all" ? 1 : 0);

  const hasActiveFilters =
    (routeMode === "query" && selectedCountry !== "all") ||
    selectedCity !== "all" ||
    selectedCategory !== "all" ||
    hebrewOnly ||
    Boolean(q);

  const headingTitle =
    selectedCountry !== "all" && selectedCountryObj
      ? `מוצ׳יקארד ${selectedCountryObj.label}`
      : "מוצ׳יקארד";

  // Group benefits by city when viewing a specific country without a city or text filter
  const groupedByCity = React.useMemo(() => {
    if (selectedCountry === "all" || selectedCity !== "all" || Boolean(q)) {
      return null;
    }
    const map = new Map<string, MuchicardBenefit[]>();
    for (const b of filteredBenefits) {
      const existing = map.get(b.city);
      if (existing) {
        existing.push(b);
      } else {
        map.set(b.city, [b]);
      }
    }
    return Array.from(map.entries()).map(([city, items]) => ({ city, items }));
  }, [filteredBenefits, selectedCountry, selectedCity, q]);

  const clearAllFilters = () => {
    setQueryOverride(null);
    updateSearchParams({
      country: routeMode === "query" ? null : searchParams.get("country"),
      city: null,
      cat: null,
      category: null,
      he: null,
      q: null,
    });
  };

  const renderBenefitCard = (b: MuchicardBenefit) => {
    const waUrl = buildWhatsAppUrl(
      b.whatsappPhone,
      b.whatsappLang === "he" ? b.nameHe : b.nameEn,
      b.discountBadge,
      b.discountBadgeEn,
      b.whatsappLang
    );

    const secondaryLang = b.secondaryWhatsappLang ?? "en";
    const secondaryWaUrl = b.secondaryWhatsappPhone
      ? buildWhatsAppUrl(
          b.secondaryWhatsappPhone,
          secondaryLang === "he" ? b.nameHe : b.nameEn,
          b.discountBadge,
          b.discountBadgeEn,
          secondaryLang
        )
      : null;

    const locationLabel =
      selectedCountry === "all"
        ? `${b.countryNameHe} · ${b.city}`
        : b.city;

    return (
      <m.article
        key={b.id}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.2, ease: EASE_OUT }}
        className="flex flex-col justify-between overflow-hidden rounded-xl border border-card-edge bg-card shadow-card transition-[border-color,box-shadow] hover:border-primary/45 hover:shadow-card-hover"
      >
        {/* Structured Top Header Bar: discount badge + location/category chip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-card-edge/70 bg-surface/55 px-4 py-2.5 sm:px-5">
          <span className="inline-flex items-center rounded-md border border-accent-soft-border bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-accent-soft-foreground">
            {b.discountBadge}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-surface-chip px-2 py-0.5 text-xs font-semibold text-foreground/85">
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-primary/80"
              aria-hidden="true"
            />
            <span>
              {locationLabel} · {b.categoryLabel}
            </span>
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-3.5 px-4 py-3.5 sm:px-5 sm:py-4">
          <div className="space-y-2.5">
            {/* Business name + subtle inline Hebrew/kosher trust cues */}
            <div className="space-y-1">
              <h3 className="text-base font-bold leading-snug text-foreground sm:text-lg">
                {b.nameHe}
              </h3>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                <Bdi className="font-medium text-muted-foreground">
                  {b.nameEn}
                </Bdi>
                {b.whatsappLang === "he" && (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-nature">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-nature"
                      aria-hidden="true"
                    />
                    <span>מענה בעברית</span>
                  </span>
                )}
                {b.isKosherFriendly && (
                  <span className="font-medium text-muted-foreground">
                    · כשר / שבת
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-foreground/90">
              {b.description}
            </p>

            {b.exclusionNote && (
              <p className="inline-flex items-center gap-1.5 rounded-md border border-accent-soft-border bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent-soft-foreground">
                <AlertTriangle
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{b.exclusionNote}</span>
              </p>
            )}
          </div>

          {/* Balanced single-row action bar: 1 primary button + up to 2 quiet text+icon links */}
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-card-edge/70 pt-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 sm:min-h-10 items-center justify-center gap-1.5 rounded-lg border border-nature/30 bg-nature-soft px-3.5 text-sm font-bold text-nature-soft-foreground transition-colors hover:bg-nature hover:text-nature-foreground whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>וואטסאפ · {WHATSAPP_LANG_LABELS[b.whatsappLang]}</span>
            </a>

            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
              {secondaryWaUrl && (
                <a
                  href={secondaryWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-nature whitespace-nowrap"
                >
                  <MessageCircle
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{b.secondaryLabelHe || "וואטסאפ נוסף"}</span>
                </a>
              )}

              {b.reviewsUrl && (
                <a
                  href={b.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary whitespace-nowrap"
                >
                  <Star
                    className="h-3.5 w-3.5 shrink-0 text-vip-gold"
                    aria-hidden="true"
                  />
                  <span>המלצות מטיילים</span>
                </a>
              )}

              {b.entradaUrl && !(secondaryWaUrl && b.reviewsUrl) && (
                <a
                  href={b.entradaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary whitespace-nowrap"
                >
                  <span>Entrada</span>
                  <ArrowRight
                    className="h-3 w-3 shrink-0 rtl:rotate-180"
                    aria-hidden="true"
                  />
                  <span className="sr-only"> (נפתח בחלון חדש)</span>
                </a>
              )}

              {b.bookingUrl &&
                !(secondaryWaUrl && b.reviewsUrl) &&
                !(secondaryWaUrl && b.entradaUrl) && (
                  <a
                    href={b.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary whitespace-nowrap"
                  >
                    <span>Booking</span>
                    <ArrowRight
                      className="h-3 w-3 shrink-0 rtl:rotate-180"
                      aria-hidden="true"
                    />
                    <span className="sr-only"> (נפתח בחלון חדש)</span>
                  </a>
                )}
            </div>
          </div>
        </div>
      </m.article>
    );
  };

  return (
    <div>
      <React.Suspense fallback={null}>
        <MuchicardSearchParamsSync onSync={setQueryString} />
      </React.Suspense>

      {/* Unified Calm Navy VIP Header across /muchicard and /muchicard/[country] */}
      <div className="mx-auto max-w-6xl px-4 pt-3.5 sm:px-6 sm:pt-6">
        <header className="rounded-xl bg-vip-surface px-4 py-3.5 text-vip-foreground sm:px-7 sm:py-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-0.5 sm:space-y-1">
            <h1 className="text-xl font-extrabold leading-tight sm:text-3xl">
              {headingTitle}
            </h1>
            <p className="text-sm text-vip-foreground/85">
              {selectedCountry !== "all" ? (
                <>
                  הטבות מאומתות בהוסטלים, אטרקציות וטרקים (מתוך מעל{" "}
                  <Bdi>800</Bdi> במועדון) · <Bdi>149</Bdi>{"\u00A0"}₪ לשנה
                </>
              ) : (
                <>
                  מעל <Bdi>800</Bdi> הנחות מאומתות בהוסטלים, אטרקציות, טרקים
                  וטיסות ביבשת · <Bdi>149</Bdi>{"\u00A0"}₪ לשנה
                </>
              )}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setManualModalMode("new")}
                className="inline-flex min-h-11 sm:min-h-10 cursor-pointer items-center gap-2 rounded-lg bg-vip-gold px-3.5 sm:px-4 text-sm font-bold text-vip-gold-foreground transition hover:bg-vip-gold-hover whitespace-nowrap"
              >
                <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>להצטרפות</span>
              </button>

              {countryGuideHref && selectedCountryObj && (
                <Link
                  href={countryGuideHref}
                  className="inline-flex min-h-11 sm:min-h-10 items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3.5 text-sm font-semibold text-white transition hover:bg-white/20 whitespace-nowrap"
                >
                  <span>למדריך המלא של {selectedCountryObj.label}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
              )}
            </div>

            <div className="flex items-center gap-3 text-xs font-medium text-vip-foreground/80">
              <a
                href="#muchicard-faq-heading"
                className="inline-flex min-h-10 items-center transition hover:text-vip-foreground whitespace-nowrap"
              >
                איך זה עובד?
              </a>
              <span aria-hidden="true" className="text-vip-foreground/30">
                ·
              </span>
              <button
                type="button"
                onClick={() => setManualModalMode("renew")}
                className="inline-flex min-h-10 cursor-pointer items-center transition hover:text-vip-foreground whitespace-nowrap"
              >
                הארכת תוקף
              </button>
            </div>
          </div>
        </div>
      </header>
      </div>

      {/* Airbnb / AllTrails Hybrid Sticky 2-Row Filter Bar */}
      <div className="sticky top-14 sm:top-16 z-20 mt-3 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-2.5 sm:px-6">
        {/* Row 1: Compact Search + Mobile Filter Toggle + Desktop Inline Controls */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 min-w-0">
            <Search
              className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                const nextVal = e.target.value;
                if (nextVal === "" && urlQuery !== "") {
                  setQueryOverride(null);
                  updateSearchParams({ q: null });
                } else {
                  setQueryOverride({ urlValue: urlQuery, text: nextVal });
                }
              }}
              onBlur={() => {
                const trimmed = searchQuery.trim();
                if (trimmed !== urlQuery) {
                  setQueryOverride(null);
                  updateSearchParams({ q: trimmed || null });
                }
              }}
              placeholder="חיפוש הוסטל, עיר, טרק או כשר..."
              aria-label="חיפוש בהטבות מוצ׳יקארד"
              className="min-h-11 sm:min-h-10 w-full rounded-lg border border-border bg-card ps-9 pe-8 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="נקה חיפוש"
                onClick={() => {
                  setQueryOverride(null);
                  updateSearchParams({ q: null });
                }}
                className="absolute end-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Mobile (<md) Filter Drawer Toggle */}
          <button
            type="button"
            aria-expanded={mobileFiltersOpen}
            aria-controls="mobile-muchicard-filters"
            onClick={() =>
              setMobileFiltersOpen((prev) => {
                if (!prev) setChipsHidden(false);
                return !prev;
              })
            }
            className={`inline-flex min-h-11 sm:min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-sm font-bold transition md:hidden ${
              mobileFiltersOpen || mobileFilterActiveCount > 0
                ? "border-primary bg-primary-soft text-primary-soft-foreground"
                : "border-border bg-card text-foreground hover:bg-muted"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>סינון</span>
            {mobileFilterActiveCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-primary px-1 text-xs font-bold text-primary-foreground tabular-nums">
                {mobileFilterActiveCount}
              </span>
            )}
          </button>

          {/* Desktop (md+) Inline Category Select */}
          <div className="hidden md:block shrink-0">
            <select
              aria-label="סינון לפי קטגוריה"
              value={selectedCategory}
              onChange={(e) =>
                updateSearchParams({
                  cat: e.target.value === "all" ? null : e.target.value,
                  category: null,
                })
              }
              className={`h-10 cursor-pointer rounded-lg border px-3 text-sm font-semibold transition focus:border-primary focus:outline-none ${
                selectedCategory !== "all"
                  ? "border-primary bg-primary-soft text-primary-soft-foreground"
                  : "border-border bg-card text-foreground hover:bg-muted"
              }`}
            >
              {CATEGORY_FILTERS.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Desktop (md+) Inline City Select when country has multiple cities */}
          {showCityRow && (
            <div className="hidden md:block shrink-0">
              <select
                aria-label="סינון לפי עיר"
                value={selectedCity}
                onChange={(e) =>
                  updateSearchParams({
                    city: e.target.value === "all" ? null : e.target.value,
                  })
                }
                className={`h-10 cursor-pointer rounded-lg border px-3 text-sm font-semibold transition focus:border-primary focus:outline-none ${
                  selectedCity !== "all"
                    ? "border-primary bg-primary-soft text-primary-soft-foreground"
                    : "border-border bg-card text-foreground hover:bg-muted"
                }`}
              >
                <option value="all">כל הערים</option>
                {availableCities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Desktop (md+) Inline Hebrew Toggle */}
          <button
            type="button"
            role="switch"
            aria-checked={hebrewOnly}
            onClick={() =>
              updateSearchParams({ he: hebrewOnly ? null : "1" })
            }
            className={`hidden md:inline-flex min-h-11 sm:min-h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3.5 text-sm font-bold transition whitespace-nowrap ${
              hebrewOnly
                ? "border-nature bg-nature text-nature-foreground"
                : "border-nature/25 bg-nature-soft text-nature-soft-foreground hover:border-nature/50"
            }`}
          >
            <Languages className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>מענה בעברית</span>
          </button>
        </div>

        {/* Row 2: Single horizontal chip strip with trailing-edge scroll fade only (collapsible on mobile scroll) */}
        <div
          className={`transition-[max-height,opacity,padding] duration-200 overflow-hidden md:max-h-none md:opacity-100 md:pointer-events-auto md:pt-2 md:pb-0.5 ${
            isChipsHidden
              ? "max-h-0 opacity-0 pt-0 pb-0 pointer-events-none"
              : "max-h-16 opacity-100 pt-2 pb-0.5"
          }`}
        >
          <div className="scroll-fade-end scroll-fade-end-mobile-only flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {/* Mobile inline Hebrew toggle chip */}
            <button
              type="button"
              role="switch"
              aria-checked={hebrewOnly}
              onClick={() =>
                updateSearchParams({ he: hebrewOnly ? null : "1" })
              }
              className={`inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs sm:text-sm font-bold transition whitespace-nowrap md:hidden ${
                hebrewOnly
                  ? "border-nature bg-nature text-nature-foreground"
                  : "border-nature/30 bg-nature-soft text-nature-soft-foreground"
              }`}
            >
              <Languages className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>מענה בעברית</span>
            </button>

            <span
              aria-hidden="true"
              className="h-4 w-px shrink-0 bg-border md:hidden"
            />

            {COUNTRY_FILTERS.map((c) => {
              const active = selectedCountry === c.slug;
              const preservedParams = new URLSearchParams();
              if (selectedCategory !== "all") {
                preservedParams.set("cat", selectedCategory);
              }
              if (hebrewOnly) {
                preservedParams.set("he", "1");
              }
              if (searchQuery.trim()) {
                preservedParams.set("q", searchQuery.trim());
              }
              const preservedQs = preservedParams.toString();
              const baseHref =
                c.slug === "all" ? "/muchicard" : `/muchicard/${c.slug}`;
              const href = preservedQs ? `${baseHref}?${preservedQs}` : baseHref;
              return (
                <Link
                  key={c.slug}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-10 shrink-0 items-center rounded-lg px-3 py-1.5 text-xs sm:text-sm transition whitespace-nowrap ${
                    active
                      ? "bg-primary font-bold text-primary-foreground"
                      : "bg-muted font-medium text-foreground hover:bg-border/60"
                  }`}
                >
                  {c.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Expandable Mobile City & Category Panel */}
        <AnimatePresence initial={false}>
          {mobileFiltersOpen && (
            <m.div
              id="mobile-muchicard-filters"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="overflow-hidden md:hidden"
            >
              <div className="mt-2.5 space-y-3 border-t border-border pt-3 pb-1">
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-muted-foreground">
                    קטגוריה
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORY_FILTERS.map((cat) => {
                      const active = selectedCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            updateSearchParams({
                              cat: cat.id === "all" ? null : cat.id,
                              category: null,
                            })
                          }
                          className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs transition ${
                            active
                              ? "bg-primary font-bold text-primary-foreground"
                              : "bg-muted font-medium text-foreground hover:bg-border/60"
                          }`}
                        >
                          {cat.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {showCityRow && (
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-muted-foreground">
                      עיר
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        aria-pressed={selectedCity === "all"}
                        onClick={() => updateSearchParams({ city: null })}
                        className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs transition ${
                          selectedCity === "all"
                            ? "bg-primary font-bold text-primary-foreground"
                            : "bg-muted font-medium text-foreground hover:bg-border/60"
                        }`}
                      >
                        כל הערים
                      </button>
                      {availableCities.map((city) => {
                        const active = selectedCity === city;
                        return (
                          <button
                            key={city}
                            type="button"
                            aria-pressed={active}
                            onClick={() => updateSearchParams({ city })}
                            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs transition ${
                              active
                                ? "bg-primary font-bold text-primary-foreground"
                                : "bg-muted font-medium text-foreground hover:bg-border/60"
                            }`}
                          >
                            {city}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-2 border-t border-border pt-2.5">
                  {mobileFilterActiveCount > 0 ? (
                    <button
                      type="button"
                      onClick={() =>
                        updateSearchParams({
                          city: null,
                          cat: null,
                          category: null,
                        })
                      }
                      className="inline-flex min-h-10 sm:min-h-9 cursor-pointer items-center justify-center text-xs font-semibold text-muted-foreground hover:text-foreground"
                    >
                      איפוס סינון
                    </button>
                  ) : (
                    <span className="hidden sm:inline" />
                  )}
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    className="inline-flex w-full sm:w-auto justify-center items-center min-h-11 sm:min-h-10 cursor-pointer rounded-lg bg-primary px-3.5 text-sm font-bold text-primary-foreground"
                  >
                    הצגת <Bdi>{filteredBenefits.length}</Bdi> תוצאות
                  </button>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
        </div>
      </div>

      {/* Full-Bleed Cool Slate Surface for Benefits Directory */}
      <section className="border-b border-border bg-surface py-4 sm:py-7">
        <div className="mx-auto max-w-6xl space-y-4 px-4 sm:px-6">
          {/* Results Count */}
          <div className="flex items-center justify-between gap-2 px-0.5">
            <div className="text-xs font-semibold text-foreground sm:text-sm">
              מציג <Bdi>{filteredBenefits.length}</Bdi> עסקים מומלצים (מתוך מעל{" "}
              <Bdi>800</Bdi> במועדון)
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="cursor-pointer text-xs font-bold text-primary hover:underline whitespace-nowrap"
              >
                ניקוי סינונים
              </button>
            )}
          </div>

          {/* Compact 1-line Redemption Rules & Exclusions Disclosure */}
          <details className="guide-disclosure group rounded-lg border border-card-edge bg-card/90">
            <summary className="flex cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-semibold text-foreground select-none hover:bg-card">
              <span className="leading-snug">
                תנאי מימוש חשובים: הזמנה ישירה בלבד (לא דרך אתרי תיווך) · החרגות בחגים
              </span>
              <ChevronDown
                className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="space-y-1 border-t border-card-edge/70 px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
              <p>
                ההנחות תקפות בהזמנה ישירה מול בית העסק (בוואטסאפ או בקבלה בהצגת הכרטיס), ואינן תקפות דרך{" "}
                <Bdi>Booking, Hostelworld, Airbnb</Bdi> או <Bdi>Entrada</Bdi>.
              </p>
              <p>
                בתקופות שיא (סילבסטר, קרנבל וחגים מקומיים) ייתכנו החרגות בחלק מבתי העסק. מומלץ לוודא זמינות מראש בוואטסאפ.
              </p>
            </div>
          </details>

          {/* Benefits Grid — Grouped by City on specific country views, or flat grid */}
          {filteredBenefits.length === 0 ? (
            <div className="space-y-3 rounded-xl border border-card-edge bg-card p-8 text-center shadow-card">
              <div className="text-base font-bold text-foreground">
                לא נמצאו עסקים התואמים לסינון הנוכחי
              </div>
              <p className="text-xs text-muted-foreground">
                נסו לכבות את מתג &quot;מענה בעברית&quot; או לבחור &quot;כל הערים&quot;.
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex h-9 cursor-pointer items-center rounded-lg bg-primary px-4 text-xs font-bold text-primary-foreground transition hover:bg-primary-hover"
                >
                  הצגת כל העסקים
                </button>
              )}
            </div>
          ) : groupedByCity ? (
            <div className="space-y-7">
              {groupedByCity.map((group) => (
                <section key={group.city} className="space-y-3">
                  <div className="flex items-center justify-between border-b border-card-edge pb-2">
                    <h2 className="flex items-center gap-2 text-base font-bold text-foreground sm:text-lg">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{group.city}</span>
                      <span className="text-xs font-semibold text-muted-foreground">
                        (<Bdi>{group.items.length}</Bdi>)
                      </span>
                    </h2>
                    {groupedByCity.length > 1 && (
                      <button
                        type="button"
                        onClick={() => updateSearchParams({ city: group.city })}
                        className="cursor-pointer text-xs font-semibold text-primary hover:underline"
                      >
                        רק {group.city}
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <AnimatePresence initial={false} mode="popLayout">
                      {group.items.map((b) => renderBenefitCard(b))}
                    </AnimatePresence>
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <AnimatePresence initial={false} mode="popLayout">
                {filteredBenefits.map((b) => renderBenefitCard(b))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-10">
        {/* Persistent Join Card CTA */}
        <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-card-edge bg-surface p-5 sm:flex-row">
          <div className="space-y-1 text-center sm:text-start">
            <div className="text-sm font-bold text-foreground">
              עדיין אין לכם כרטיס מוצ׳יקארד בתוקף?
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              הצטרפו עכשיו ב-<Bdi>149</Bdi>{"\u00A0"}₪ לשנה (כולל כרטיסי יציאה חינם ב-FlyOut)
              וקבלו כרטיס דיגיטלי אישי שמוכן להצגה גם ללא קליטה בהרים.
            </p>
          </div>
          <div className="flex w-full sm:w-auto flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setManualModalMode("new")}
              className="inline-flex w-full sm:w-auto justify-center min-h-11 sm:min-h-10 cursor-pointer items-center rounded-lg bg-vip-surface px-4 text-sm font-bold text-vip-gold transition hover:opacity-95 whitespace-nowrap"
            >
              הצטרפות והנפקת כרטיס VIP
            </button>
            <button
              type="button"
              onClick={() => setManualModalMode("renew")}
              className="inline-flex w-full sm:w-auto justify-center min-h-11 sm:min-h-10 cursor-pointer items-center rounded-lg border border-card-edge bg-card px-4 text-sm font-semibold text-foreground transition hover:bg-background whitespace-nowrap"
            >
              הארכת תוקף כרטיס
            </button>
          </div>
        </div>

        {/* How It Works & FAQ */}
        <section aria-labelledby="muchicard-faq-heading" className="space-y-3 pt-2">
          <h2
            id="muchicard-faq-heading"
            className="scroll-mt-40 md:scroll-mt-48 text-xl font-bold text-foreground"
          >
            איך זה עובד? שאלות נפוצות
          </h2>
          <div className="divide-y divide-border overflow-hidden rounded-xl border border-card-edge bg-card shadow-card">
            {MUCHICARD_FAQ_ITEMS.map((item) => (
              <details key={item.q} className="guide-disclosure group">
                <summary className="flex cursor-pointer items-center justify-between gap-2 p-4 text-sm font-bold text-foreground transition hover:bg-surface/60 select-none">
                  <span>{item.q}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="border-t border-border bg-surface/50 p-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>

      <MuchicardSignupModal
        open={activeModalMode !== null}
        mode={activeModalMode ?? "new"}
        onClose={handleCloseModal}
      />
    </div>
  );
}
