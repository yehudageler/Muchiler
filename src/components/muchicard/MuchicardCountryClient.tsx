"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type { BenefitCategory, MuchicardBenefit } from "@/types/muchiler";
import { closeDialogSmoothly } from "@/lib/dialog-motion";
import { cn, normalizeSearchText } from "@/lib/utils";
import { Bdi } from "@/components/ui/bdi";
import { CountryFlag } from "@/components/ui/country-flag";
import { BusinessBenefitCard } from "@/components/ui/info-card";

const BusinessDetailSheet = dynamic(
  () =>
    import("@/components/ui/business-detail-sheet").then(
      (mod) => mod.BusinessDetailSheet
    ),
  { ssr: false }
);

const MuchicardSignupModal = dynamic(
  () =>
    import("@/components/muchicard/MuchicardSignupModal").then(
      (mod) => mod.MuchicardSignupModal
    ),
  { ssr: false }
);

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

function CityPickerSheet({
  cityCounts,
  totalCount,
  selectedCity,
  onSelect,
  onClose,
}: {
  cityCounts: { city: string; count: number }[];
  totalCount: number;
  selectedCity: string;
  onSelect: (city: string) => void;
  onClose: () => void;
}) {
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const titleId = React.useId();

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };
    const handleCancel = (e: Event) => {
      e.preventDefault();
      void closeDialogSmoothly(dialog);
    };
    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("cancel", handleCancel);

    let cleanupFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          void closeDialogSmoothly(dialog);
        }
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      cleanupFallback = () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("cancel", handleCancel);
      cleanupFallback?.();
    };
  }, [onClose]);

  const chooseCity = (city: string) => {
    onSelect(city);
    if (dialogRef.current) {
      void closeDialogSmoothly(dialogRef.current);
    } else {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      className="muchiler-sheet mt-auto mb-0 mx-0 w-full max-w-none overflow-hidden rounded-t-2xl rounded-b-none border-t border-card-edge bg-background p-0 text-foreground shadow-[0_-8px_28px_rgba(14,36,54,0.18)] open:flex open:flex-col max-h-[80dvh] lg:hidden"
    >
      <div className="relative shrink-0 flex items-center justify-between border-b border-card-edge px-4 py-3">
        <h2
          id={titleId}
          className="font-heading text-base font-bold text-heading"
        >
          בחירת עיר
        </h2>
        <button
          type="button"
          onClick={() => {
            if (dialogRef.current) {
              void closeDialogSmoothly(dialogRef.current);
            }
          }}
          aria-label="סגירת בחירת עיר"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-surface-chip text-heading hover:bg-border/70 active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => chooseCity("all")}
            aria-pressed={selectedCity === "all"}
            className={cn(
              "flex min-h-12 w-full items-center justify-between gap-3 rounded-lg px-3.5 text-sm transition-colors cursor-pointer",
              selectedCity === "all"
                ? "bg-primary-soft font-bold text-primary"
                : "font-medium text-heading hover:bg-surface"
            )}
          >
            <span>כל הערים</span>
            <span className="inline-flex items-center gap-2">
              <Bdi className="text-sm text-muted-foreground">{totalCount}</Bdi>
              {selectedCity === "all" && (
                <Check className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
              )}
            </span>
          </button>

          {cityCounts.map((item) => {
            const active = selectedCity === item.city;
            return (
              <button
                key={item.city}
                type="button"
                onClick={() => chooseCity(item.city)}
                aria-pressed={active}
                className={cn(
                  "flex min-h-12 w-full items-center justify-between gap-3 rounded-lg px-3.5 text-sm transition-colors cursor-pointer",
                  active
                    ? "bg-primary-soft font-bold text-primary"
                    : "font-medium text-heading hover:bg-surface"
                )}
              >
                <span>{item.city}</span>
                <span className="inline-flex items-center gap-2">
                  <Bdi className="text-sm text-muted-foreground">{item.count}</Bdi>
                  {active && (
                    <Check className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </dialog>
  );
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

  const [mobileSearchOpen, setMobileSearchOpen] = React.useState(false);
  const mobileSearchInputRef = React.useRef<HTMLInputElement>(null);
  const [citySheetOpen, setCitySheetOpen] = React.useState(false);
  const [manualBenefit, setManualBenefit] =
    React.useState<MuchicardBenefit | null>(null);
  const [signupModalOpen, setSignupModalOpen] = React.useState(false);

  React.useEffect(() => {
    if (mobileSearchOpen) {
      requestAnimationFrame(() => mobileSearchInputRef.current?.focus());
    }
  }, [mobileSearchOpen]);

  const hasRestaurants = React.useMemo(
    () => benefits.some((b) => b.category === "restaurants"),
    [benefits]
  );
  const hasCarnival = React.useMemo(
    () => benefits.some((b) => b.category === "carnival"),
    [benefits]
  );
  const hasKosher = React.useMemo(
    () => benefits.some((b) => b.isKosherFriendly),
    [benefits]
  );

  const categories = React.useMemo(() => {
    const list = [...BASE_CATEGORIES];
    if (hasRestaurants) {
      list.push({ id: "restaurants", label: "מסעדות" });
    }
    if (hasCarnival) {
      list.push({ id: "carnival", label: "קרנבל" });
    }
    return list;
  }, [hasCarnival, hasRestaurants]);

  const rawCategory =
    searchParams.get("cat") || searchParams.get("category") || "all";
  const activeCategory: "all" | BenefitCategory = categories.some(
    (c) => c.id === rawCategory
  )
    ? (rawCategory as "all" | BenefitCategory)
    : "all";

  const cityCounts = React.useMemo(() => {
    const map = new Map<string, number>();
    for (const b of benefits) {
      map.set(b.city, (map.get(b.city) ?? 0) + 1);
    }
    return Array.from(map.entries()).map(([city, count]) => ({ city, count }));
  }, [benefits]);

  const availableCities = React.useMemo(
    () => cityCounts.map((c) => c.city),
    [cityCounts]
  );

  const rawCity = searchParams.get("city") || "all";
  const selectedCity = availableCities.includes(rawCity) ? rawCity : "all";
  const hebrewOnly = searchParams.get("he") === "1";
  const kosherOnly = searchParams.get("kosher") === "1";
  const urlQuery = searchParams.get("q") ?? "";
  const urlBenefitId = searchParams.get("benefit");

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

  const urlBenefit = React.useMemo(() => {
    if (!urlBenefitId) return null;
    return (
      benefits.find(
        (b) => b.id === urlBenefitId || b.legacyId === urlBenefitId
      ) ?? null
    );
  }, [benefits, urlBenefitId]);

  const selectedBenefit = manualBenefit ?? urlBenefit;

  const handleCloseSheet = React.useCallback(() => {
    setManualBenefit(null);
    if (searchParams.has("benefit")) {
      updateSearchParams({ benefit: null });
    }
  }, [searchParams, updateSearchParams]);

  const q = normalizeSearchText(searchQuery);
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
      if (kosherOnly && !b.isKosherFriendly) return false;
      if (q) {
        const kosherMatch =
          b.isKosherFriendly && (q.includes("כשר") || q.includes("שבת"));
        if (
          !kosherMatch &&
          !normalizeSearchText(b.nameHe).includes(q) &&
          !normalizeSearchText(b.nameEn).includes(q) &&
          !normalizeSearchText(b.city).includes(q) &&
          !normalizeSearchText(b.description).includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [activeCategory, benefits, hebrewOnly, kosherOnly, q, selectedCity]);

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
    const groups: {
      city: string;
      items: MuchicardBenefit[];
      startIndex: number;
    }[] = [];
    let offset = 0;
    for (const [city, items] of map.entries()) {
      groups.push({ city, items, startIndex: offset });
      offset += items.length;
    }
    return groups;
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
      kosher: null,
      q: null,
    });
  };

  const hasActiveFilters =
    activeCategory !== "all" ||
    selectedCity !== "all" ||
    hebrewOnly ||
    kosherOnly ||
    Boolean(q);

  const activeCategoryLabel =
    categories.find((c) => c.id === activeCategory)?.label ?? activeCategory;

  const isMobileSearchVisible = mobileSearchOpen || searchQuery.length > 0;

  // Peru currently ships a curated sample of the full 85+ benefit club.
  const isPeruSample = countrySlug === "peru" && benefits.length < 20;

  const mobileVipBanner = (
    <div className="lg:hidden md:col-span-2 rounded-xl border border-vip-gold/40 bg-vip-surface px-3.5 py-2.5 text-vip-foreground flex items-center justify-between gap-3">
      <span className="text-sm font-medium text-white/95">
        עדיין אין לך מוצ׳יקארד?{" "}
        <span className="font-bold text-vip-gold">
          <Bdi>149</Bdi>{"\u00A0"}₪
        </span>{" "}
        לשנה
      </span>
      <button
        type="button"
        onClick={() => setSignupModalOpen(true)}
        className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-vip-gold px-4 text-sm font-bold text-vip-gold-foreground hover:bg-vip-gold-hover cursor-pointer"
      >
        הצטרפות
      </button>
    </div>
  );

  return (
    <div className="bg-surface min-h-[70vh]">
      <React.Suspense fallback={null}>
        <MuchicardCountrySearchParamsSync onSync={setQueryString} />
      </React.Suspense>

      {/* Unified Top Bar: Sticky on Mobile (<lg), clean static header on Desktop (lg+) */}
      <header className="sticky top-0 lg:static z-30 w-full bg-background/[0.98] backdrop-blur border-b border-card-edge">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-center justify-between pt-2 pb-1.5 lg:py-5 gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Link
                href="/muchicard"
                aria-label="חזרה למוצ׳יקארד"
                className="w-11 h-11 lg:w-10 lg:h-10 rounded-lg flex items-center justify-center text-heading hover:bg-surface active:scale-95 transition-all shrink-0"
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <CountryFlag slug={countrySlug} label={countryNameHe} />
              <div className="min-w-0">
                <h1 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold text-heading truncate">
                  הטבות מוצ׳יקארד ב{countryNameHe}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                href={countryGuideHref}
                className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg border border-card-edge bg-muted/50 px-3 text-sm font-semibold text-primary hover:bg-primary-soft transition-colors"
              >
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>מדריך {countryNameHe}</span>
              </Link>
              <button
                type="button"
                aria-label={
                  isMobileSearchVisible
                    ? "סגירת חיפוש"
                    : "חיפוש בהטבות המדינה"
                }
                aria-expanded={isMobileSearchVisible}
                onClick={() => {
                  if (mobileSearchOpen && searchQuery) {
                    handleSearchChange("");
                  }
                  setMobileSearchOpen((prev) => !prev);
                }}
                className={cn(
                  "lg:hidden w-11 h-11 rounded-lg flex items-center justify-center transition-colors cursor-pointer",
                  isMobileSearchVisible
                    ? "bg-primary-soft text-primary"
                    : "text-heading hover:bg-surface"
                )}
              >
                <Search className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Mobile Collapsible Search Input */}
          {isMobileSearchVisible && (
            <div className="pb-2 lg:hidden">
              <div className="relative flex items-center h-11 rounded-lg border border-card-edge bg-muted/60 focus-within:bg-background focus-within:border-primary transition-colors">
                <Search
                  className="pointer-events-none absolute start-3 h-4 w-4 text-primary"
                  aria-hidden="true"
                />
                <input
                  ref={mobileSearchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder={`חיפוש הוסטל, עיר או טרק ב${countryNameHe}...`}
                  aria-label={`חיפוש הטבות ב${countryNameHe}`}
                  className="h-full w-full bg-transparent ps-9 pe-11 text-sm text-heading placeholder:text-muted-foreground focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="ניקוי חיפוש"
                    onClick={() => handleSearchChange("")}
                    className="absolute end-0.5 inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground hover:text-heading cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Mobile Sticky 2-Row Filter Bar */}
          <div className="lg:hidden space-y-2 pb-2.5">
            {/* Row 1: City Picker Sheet Trigger + Service Switches */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-fade-end">
              {cityCounts.length > 1 && (
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-expanded={citySheetOpen}
                  onClick={() => setCitySheetOpen(true)}
                  className={cn(
                    "inline-flex h-11 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-sm whitespace-nowrap active:scale-95 transition-all cursor-pointer",
                    selectedCity !== "all"
                      ? "bg-primary border-primary text-primary-foreground font-bold"
                      : "bg-card border-card-edge text-heading font-semibold hover:bg-surface-chip"
                  )}
                >
                  <span>{selectedCity === "all" ? "כל הערים" : selectedCity}</span>
                  <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                role="switch"
                aria-checked={hebrewOnly}
                onClick={() =>
                  updateSearchParams({ he: hebrewOnly ? null : "1" })
                }
                className={cn(
                  "h-11 px-3 rounded-lg border text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 active:scale-95 transition-all cursor-pointer",
                  hebrewOnly
                    ? "bg-nature-soft border-nature/45 text-nature-deep"
                    : "bg-card border-card-edge text-heading hover:bg-muted/60"
                )}
              >
                <span>מענה בעברית</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex h-4 w-7 shrink-0 items-center rounded-full p-0.5 transition-colors",
                    hebrewOnly ? "bg-nature" : "bg-muted-foreground/30"
                  )}
                >
                  <span
                    className={cn(
                      "h-3 w-3 rounded-full bg-background shadow-xs transition-transform",
                      hebrewOnly
                        ? "rtl:-translate-x-3 ltr:translate-x-3"
                        : "translate-x-0"
                    )}
                  />
                </span>
              </button>

              {hasKosher && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={kosherOnly}
                  onClick={() =>
                    updateSearchParams({ kosher: kosherOnly ? null : "1" })
                  }
                  className={cn(
                    "h-11 px-3 rounded-lg border text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 active:scale-95 transition-all cursor-pointer",
                    kosherOnly
                      ? "bg-primary-soft border-primary/45 text-primary-soft-foreground"
                      : "bg-card border-card-edge text-heading hover:bg-muted/60"
                  )}
                >
                  <span>כשר / שבת</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-flex h-4 w-7 shrink-0 items-center rounded-full p-0.5 transition-colors",
                      kosherOnly ? "bg-primary" : "bg-muted-foreground/30"
                    )}
                  >
                    <span
                      className={cn(
                        "h-3 w-3 rounded-full bg-background shadow-xs transition-transform",
                        kosherOnly
                          ? "rtl:-translate-x-3 ltr:translate-x-3"
                          : "translate-x-0"
                      )}
                    />
                  </span>
                </button>
              )}
            </div>

            {/* Row 2: Horizontal Category Chips */}
            <div
              role="group"
              aria-label="סינון לפי קטגוריה"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-fade-end"
            >
              {categories.map((cat) => {
                const active = activeCategory === cat.id;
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
                    className={cn(
                      "inline-flex min-h-11 h-11 items-center px-3.5 rounded-lg border text-sm whitespace-nowrap shrink-0 active:scale-95 transition-all cursor-pointer",
                      active
                        ? "bg-primary-soft border-primary/45 text-primary-soft-foreground font-bold"
                        : "bg-card border-card-edge text-muted-foreground font-medium hover:bg-surface-chip hover:text-heading"
                    )}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 sm:py-8">
        <div className="lg:grid lg:grid-cols-[280px_1fr] lg:items-start lg:gap-8">
          {/* Desktop (lg+) Sticky Inline-Start Filter Sidebar */}
          <aside
            aria-label="סינון הטבות"
            className="hidden lg:block lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto lg:overscroll-contain space-y-3"
          >
            <div className="rounded-xl border border-card-edge bg-card p-3.5 shadow-card space-y-3.5 text-start">
              {/* Always-open Desktop Search */}
              <div className="space-y-1.5">
                <label
                  htmlFor="desktop-country-search"
                  className="text-xs font-bold text-muted-foreground"
                >
                  חיפוש חופשי ב{countryNameHe}
                </label>
                <div className="relative flex items-center h-9 rounded-lg border border-card-edge bg-muted/60 focus-within:bg-background focus-within:border-primary transition-colors">
                  <Search
                    className="pointer-events-none absolute start-3 h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
                  <input
                    id="desktop-country-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder="הוסטל, עיר, טרק..."
                    className="h-full w-full bg-transparent ps-9 pe-8 text-sm text-heading placeholder:text-muted-foreground focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      aria-label="ניקוי חיפוש"
                      onClick={() => handleSearchChange("")}
                      className="absolute end-1.5 rounded-md p-1 text-muted-foreground hover:text-heading cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* Categories */}
              <div className="space-y-1.5 border-t border-border/70 pt-3">
                <p className="text-xs font-bold text-muted-foreground">קטגוריה</p>
                <div className="space-y-0.5">
                  {categories.map((cat) => {
                    const active = activeCategory === cat.id;
                    const catCount =
                      cat.id === "all"
                        ? benefits.length
                        : benefits.filter((b) => b.category === cat.id).length;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() =>
                          updateSearchParams({
                            cat: cat.id === "all" ? null : cat.id,
                            category: null,
                          })
                        }
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-sm transition-colors cursor-pointer",
                          active
                            ? "bg-primary-soft font-bold text-primary"
                            : "font-medium text-heading hover:bg-muted"
                        )}
                      >
                        <span>{cat.label}</span>
                        <Bdi className="text-xs text-muted-foreground">
                          {catCount}
                        </Bdi>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Service Switches */}
              <div className="space-y-1.5 border-t border-border/70 pt-3">
                <p className="text-xs font-bold text-muted-foreground">
                  מאפייני שירות
                </p>
                <div className="space-y-1.5">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={hebrewOnly}
                    onClick={() =>
                      updateSearchParams({ he: hebrewOnly ? null : "1" })
                    }
                    className={cn(
                      "flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold transition-colors cursor-pointer",
                      hebrewOnly
                        ? "bg-nature-soft border-nature/45 text-nature-deep"
                        : "bg-card border-card-edge text-heading hover:bg-muted/60"
                    )}
                  >
                    <span>מענה בעברית</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors",
                        hebrewOnly ? "bg-nature" : "bg-muted-foreground/30"
                      )}
                    >
                      <span
                        className={cn(
                          "h-4 w-4 rounded-full bg-background shadow-xs transition-transform",
                          hebrewOnly
                            ? "rtl:-translate-x-4 ltr:translate-x-4"
                            : "translate-x-0"
                        )}
                      />
                    </span>
                  </button>

                  {hasKosher && (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={kosherOnly}
                      onClick={() =>
                        updateSearchParams({ kosher: kosherOnly ? null : "1" })
                      }
                      className={cn(
                        "flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold transition-colors cursor-pointer",
                        kosherOnly
                          ? "bg-primary-soft border-primary/45 text-primary-soft-foreground"
                          : "bg-card border-card-edge text-heading hover:bg-muted/60"
                      )}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>כשר / שבת</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors",
                          kosherOnly ? "bg-primary" : "bg-muted-foreground/30"
                        )}
                      >
                        <span
                          className={cn(
                            "h-4 w-4 rounded-full bg-background shadow-xs transition-transform",
                            kosherOnly
                              ? "rtl:-translate-x-4 ltr:translate-x-4"
                              : "translate-x-0"
                          )}
                        />
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="w-full rounded-lg border border-card-edge py-1.5 text-xs font-bold text-primary hover:bg-primary-soft transition-colors cursor-pointer"
                >
                  איפוס כל המסננים
                </button>
              )}
            </div>

            {/* Compact Desktop VIP Conversion Card */}
            <div className="rounded-xl bg-vip-surface p-3.5 text-vip-foreground shadow-card space-y-2.5 text-start">
              <div className="flex items-center gap-1.5 text-xs font-bold text-vip-gold">
                <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>עדיין אין לך מוצ׳יקארד?</span>
              </div>
              <p className="text-xs leading-relaxed text-white/90">
                כרטיס דיגיטלי ב-<Bdi>149</Bdi>{"\u00A0"}₪ לשנה, מחזיר את עצמו כבר בטרק
                הראשון + <Bdi>FlyOut</Bdi> חינם.
              </p>
              <button
                type="button"
                onClick={() => setSignupModalOpen(true)}
                className="w-full h-9 rounded-lg bg-vip-gold text-vip-gold-foreground text-sm font-bold hover:bg-vip-gold-hover active:scale-[0.98] transition-all cursor-pointer"
              >
                להצטרפות - <Bdi>149</Bdi>{"\u00A0"}₪
              </button>
            </div>
          </aside>

          {/* Main Directory Column */}
          <div className="space-y-3 sm:space-y-5 lg:min-h-[680px]">
            {/* Horizontal City Chips (Desktop lg+ only; mobile uses sticky CityPickerSheet) */}
            {cityCounts.length > 1 && (
              <div
                role="group"
                aria-label="סינון לפי עיר"
                className="hidden lg:flex items-center gap-2 lg:flex-wrap lg:overflow-visible pb-0.5"
              >
                <button
                  type="button"
                  aria-pressed={selectedCity === "all"}
                  onClick={() => updateSearchParams({ city: null })}
                  className={cn(
                    "inline-flex h-10 lg:h-9 items-center gap-1.5 px-3 rounded-lg border text-sm whitespace-nowrap shrink-0 active:scale-95 transition-all cursor-pointer",
                    selectedCity === "all"
                      ? "bg-primary border-primary text-primary-foreground font-bold"
                      : "bg-card border-card-edge text-heading font-medium hover:bg-surface-chip"
                  )}
                >
                  <span>כל הערים</span>
                  <Bdi
                    className={cn(
                      "text-xs",
                      selectedCity === "all"
                        ? "text-primary-foreground/80"
                        : "text-muted-foreground"
                    )}
                  >
                    {benefits.length}
                  </Bdi>
                </button>
                {cityCounts.map((item) => {
                  const active = selectedCity === item.city;
                  return (
                    <button
                      key={item.city}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        updateSearchParams({
                          city: active ? null : item.city,
                        })
                      }
                      className={cn(
                        "inline-flex h-10 lg:h-9 items-center gap-1.5 px-3 rounded-lg border text-sm whitespace-nowrap shrink-0 active:scale-95 transition-all cursor-pointer",
                        active
                          ? "bg-primary border-primary text-primary-foreground font-bold"
                          : "bg-card border-card-edge text-heading font-medium hover:bg-surface-chip"
                      )}
                    >
                      <span>{item.city}</span>
                      <Bdi
                        className={cn(
                          "text-xs",
                          active
                            ? "text-primary-foreground/80"
                            : "text-muted-foreground"
                        )}
                      >
                        {item.count}
                      </Bdi>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Top Results Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-sm font-bold text-muted-foreground lg:text-lg lg:text-heading whitespace-nowrap">
                <Bdi>{filteredBenefits.length}</Bdi> הטבות
                {isPeruSample ? (
                  <>
                    {" "}
                    לדוגמה{" "}
                    <span className="text-sm font-semibold text-muted-foreground">
                      (מתוך <Bdi>85+</Bdi>)
                    </span>
                  </>
                ) : (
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
                )}
              </h2>
            </div>

            {/* Active Filter Chips Bar */}
            {hasActiveFilters && (
              <div
                aria-label="פילטרים פעילים"
                className="flex flex-wrap items-center gap-2"
              >
                {selectedCity !== "all" && (
                  <button
                    type="button"
                    onClick={() => updateSearchParams({ city: null })}
                    aria-label={`הסרת פילטר עיר ${selectedCity}`}
                    className="inline-flex min-h-11 lg:min-h-8 items-center gap-1.5 rounded-full border border-primary/30 bg-primary-soft px-3 text-sm lg:text-xs font-bold text-primary hover:bg-primary/15 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span>עיר: {selectedCity}</span>
                    <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}

                {activeCategory !== "all" && (
                  <button
                    type="button"
                    onClick={() =>
                      updateSearchParams({ cat: null, category: null })
                    }
                    aria-label={`הסרת פילטר קטגוריה ${activeCategoryLabel}`}
                    className="inline-flex min-h-11 lg:min-h-8 items-center gap-1.5 rounded-full border border-primary/30 bg-primary-soft px-3 text-sm lg:text-xs font-bold text-primary hover:bg-primary/15 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span>קטגוריה: {activeCategoryLabel}</span>
                    <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}

                {hebrewOnly && (
                  <button
                    type="button"
                    onClick={() => updateSearchParams({ he: null })}
                    aria-label="הסרת פילטר מענה בעברית"
                    className="inline-flex min-h-11 lg:min-h-8 items-center gap-1.5 rounded-full border border-nature/35 bg-nature-soft px-3 text-sm lg:text-xs font-bold text-nature-deep hover:bg-nature/15 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span>מענה בעברית</span>
                    <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}

                {kosherOnly && (
                  <button
                    type="button"
                    onClick={() => updateSearchParams({ kosher: null })}
                    aria-label="הסרת פילטר כשר / שבת"
                    className="inline-flex min-h-11 lg:min-h-8 items-center gap-1.5 rounded-full border border-primary/30 bg-primary-soft px-3 text-sm lg:text-xs font-bold text-primary-soft-foreground hover:bg-primary/15 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span>כשר / שבת</span>
                    <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}

                {Boolean(q) && (
                  <button
                    type="button"
                    onClick={() => handleSearchChange("")}
                    aria-label={`הסרת פילטר חיפוש ${searchQuery.trim()}`}
                    className="inline-flex min-h-11 lg:min-h-8 max-w-full items-center gap-1.5 rounded-full border border-card-edge bg-card px-3 text-sm lg:text-xs font-bold text-heading hover:bg-surface-chip transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span className="truncate">
                      חיפוש: &ldquo;{searchQuery.trim()}&rdquo;
                    </span>
                    <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex min-h-11 lg:min-h-8 items-center rounded-full px-2.5 text-sm lg:text-xs font-bold text-muted-foreground underline underline-offset-2 hover:text-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  נקה הכל
                </button>
              </div>
            )}

            {/* Benefits List */}
            {filteredBenefits.length === 0 ? (
              <div className="rounded-xl border border-card-edge bg-card p-6 sm:p-8 text-center space-y-3 shadow-card">
                <p className="font-heading text-base font-bold text-heading">
                  לא נמצאו הטבות התואמות לסינון הנוכחי
                </p>
                <p className="text-sm text-muted-foreground">
                  נסו להרחיב את הקטגוריה, לבחור כל הערים או לכבות את הסינונים.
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
                      {group.items.map((benefit, idx) => (
                        <React.Fragment key={benefit.id}>
                          <BusinessBenefitCard
                            benefit={benefit}
                            onSelect={setManualBenefit}
                          />
                          {group.startIndex + idx === 2 && mobileVipBanner}
                        </React.Fragment>
                      ))}
                    </div>
                  </section>
                ))}
                {filteredBenefits.length > 0 &&
                  filteredBenefits.length < 3 &&
                  mobileVipBanner}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  {filteredBenefits.map((benefit, idx) => (
                    <React.Fragment key={benefit.id}>
                      <BusinessBenefitCard
                        benefit={benefit}
                        onSelect={setManualBenefit}
                        showCity={selectedCity === "all"}
                      />
                      {idx === 2 && mobileVipBanner}
                    </React.Fragment>
                  ))}
                </div>
                {filteredBenefits.length > 0 &&
                  filteredBenefits.length < 3 &&
                  mobileVipBanner}
              </>
            )}

            {/* Booking Affiliate Card */}
            <aside
              aria-label={`הזמנת לינה נוספת ב${countryNameHe}`}
              className="rounded-xl border border-card-edge bg-card p-4 sm:p-5 shadow-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
            >
              <div className="space-y-1 text-start">
                <h3 className="font-heading text-sm sm:text-base font-bold text-heading">
                  מחפשים עוד אפשרויות לינה ב{countryNameHe}?
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  השוואת הוסטלים ומלונות דרך <Bdi>Booking.com</Bdi> (הזמנה
                  חיצונית ללא הנחת מוצ׳יקארד).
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
        </div>
      </div>

      {citySheetOpen && (
        <CityPickerSheet
          cityCounts={cityCounts}
          totalCount={benefits.length}
          selectedCity={selectedCity}
          onSelect={(city) =>
            updateSearchParams({ city: city === "all" ? null : city })
          }
          onClose={() => setCitySheetOpen(false)}
        />
      )}

      {selectedBenefit && (
        <BusinessDetailSheet
          benefit={selectedBenefit}
          onClose={handleCloseSheet}
          onJoinMuchiCard={() => {
            handleCloseSheet();
            setSignupModalOpen(true);
          }}
        />
      )}

      {signupModalOpen && (
        <MuchicardSignupModal
          open={true}
          mode="new"
          onClose={() => setSignupModalOpen(false)}
        />
      )}
    </div>
  );
}
