"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  PlaneTakeoff,
  Search,
  WifiOff,
  X,
} from "lucide-react";
import type {
  MuchicardBenefit,
  MuchicardCountrySummary,
} from "@/types/muchiler";
import type { MuchicardFaqItem } from "@/data/muchicard";
import { MUCHICARD_TRAVELER_IMAGE } from "@/lib/country-images";
import { Bdi, renderBidiText } from "@/components/ui/bdi";
import { PageHeader } from "@/components/ui/page-header";
import { SectionBand, SectionHeading } from "@/components/ui/section-band";
import { CountryFlag } from "@/components/ui/country-flag";
import { BusinessBenefitCard } from "@/components/ui/info-card";
import { ActionBanner } from "@/components/ui/action-banner";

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

interface MuchicardHubClientProps {
  countrySummaries: MuchicardCountrySummary[];
  faqItems: MuchicardFaqItem[];
}

const HOW_IT_WORKS_STEPS = [
  {
    num: 1,
    title: (
      <>
        מצטרפים ב-<Bdi>149</Bdi>{"\u00A0"}₪ לשנה
      </>
    ),
    description: "הרשמה קצרה ומהירה ללא התחייבות.",
  },
  {
    num: 2,
    title: "מקבלים כרטיס חבר דיגיטלי",
    description: "נשמר בטלפון ועובד גם ללא קליטה בהרים.",
  },
  {
    num: 3,
    title: "שולחים וואטסאפ ומקבלים הנחה",
    description: (
      <>
        הזמנה ישירה מול העסק · <Bdi>0%</Bdi> עמלה מהעסקים.
      </>
    ),
  },
] as const;

function MuchicardHubSearchParamsSync({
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

export function MuchicardHubClient({
  countrySummaries,
  faqItems,
}: MuchicardHubClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [queryString, setQueryString] = React.useState("");
  const searchParams = React.useMemo(
    () => new URLSearchParams(queryString),
    [queryString]
  );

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
  const [selectedBenefit, setSelectedBenefit] =
    React.useState<MuchicardBenefit | null>(null);
  const [searchState, setSearchState] = React.useState<{
    query: string;
    retryTick: number;
    results: MuchicardBenefit[];
    error: boolean;
  }>({
    query: "",
    retryTick: 0,
    results: [],
    error: false,
  });
  const [searchRetryTick, setSearchRetryTick] = React.useState(0);

  const urlModalMode: "new" | "renew" | null =
    searchParams.get("renew") === "1"
      ? "renew"
      : searchParams.get("join") === "1" || searchParams.get("signup") === "1"
        ? "new"
        : null;
  const activeModalMode = manualModalMode ?? urlModalMode;

  const heroRef = React.useRef<HTMLDivElement>(null);
  const bottomBannerRef = React.useRef<HTMLDivElement>(null);
  const [heroVisible, setHeroVisible] = React.useState(true);
  const [bottomBannerVisible, setBottomBannerVisible] = React.useState(false);

  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observers: IntersectionObserver[] = [];

    const heroEl = heroRef.current;
    if (heroEl) {
      const heroObserver = new IntersectionObserver(
        ([entry]) => {
          setHeroVisible(entry.isIntersecting);
        },
        { rootMargin: "-64px 0px 0px 0px", threshold: 0 }
      );
      heroObserver.observe(heroEl);
      observers.push(heroObserver);
    }

    const bannerEl = bottomBannerRef.current;
    if (bannerEl) {
      const bannerObserver = new IntersectionObserver(
        ([entry]) => {
          setBottomBannerVisible(entry.isIntersecting);
        },
        { threshold: 0.15 }
      );
      bannerObserver.observe(bannerEl);
      observers.push(bannerObserver);
    }

    return () => {
      for (const observer of observers) {
        observer.disconnect();
      }
    };
  }, []);

  const showStickyCta =
    !heroVisible &&
    !bottomBannerVisible &&
    !activeModalMode &&
    !selectedBenefit;

  const updateSearchParams = React.useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(queryString);
      for (const [key, value] of Object.entries(updates)) {
        if (!value) {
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

  const q = searchQuery.trim();
  const isSearching =
    Boolean(q) &&
    (searchState.query !== q || searchState.retryTick !== searchRetryTick);
  const searchResults =
    q && searchState.query === q && !searchState.error
      ? searchState.results
      : [];
  const searchError =
    Boolean(q) &&
    searchState.query === q &&
    searchState.retryTick === searchRetryTick &&
    searchState.error;

  React.useEffect(() => {
    if (!q) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/muchicard?q=${encodeURIComponent(q)}`,
          { signal: controller.signal }
        );
        if (!res.ok) {
          throw new Error(`Muchicard search failed (${res.status})`);
        }
        const data = (await res.json()) as { benefits?: MuchicardBenefit[] };
        if (!controller.signal.aborted) {
          setSearchState({
            query: q,
            retryTick: searchRetryTick,
            results: data.benefits ?? [],
            error: false,
          });
        }
      } catch (err) {
        if (
          !controller.signal.aborted &&
          !(err instanceof DOMException && err.name === "AbortError")
        ) {
          setSearchState({
            query: q,
            retryTick: searchRetryTick,
            results: [],
            error: true,
          });
        }
      }
    }, 150);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [q, searchRetryTick]);

  const southAmericaCards = React.useMemo(
    () => countrySummaries.filter((c) => c.region === "south-america"),
    [countrySummaries]
  );
  const centralAmericaCards = React.useMemo(
    () => countrySummaries.filter((c) => c.region === "central-america"),
    [countrySummaries]
  );

  const handleSearchInputChange = (val: string) => {
    if (val === "" && urlQuery !== "") {
      setQueryOverride(null);
      updateSearchParams({ q: null });
    } else {
      setQueryOverride({ urlValue: urlQuery, text: val });
    }
  };

  const handleClearSearch = () => {
    setQueryOverride(null);
    if (urlQuery) {
      updateSearchParams({ q: null });
    }
  };

  const renderCountryCard = (country: MuchicardCountrySummary) => {
    const isActive = country.isMuchiCardLive && country.count > 0;

    if (!isActive) {
      return (
        <div
          key={country.slug}
          aria-disabled="true"
          className="bg-muted/70 rounded-xl border border-border px-3 py-2.5 sm:px-4 sm:py-4 flex items-center justify-between gap-2 select-none"
        >
          <div className="min-w-0 text-start">
            <div className="flex items-center gap-2">
              <CountryFlag slug={country.slug} label={country.nameHe} />
              <span className="font-heading text-sm sm:text-[15px] font-bold text-muted-foreground truncate">
                {country.nameHe}
              </span>
            </div>
            <div className="hidden lg:block text-sm font-medium text-muted-foreground mt-1">
              הרשימה באתר בקרוב
            </div>
          </div>
        </div>
      );
    }

    return (
      <Link
        key={country.slug}
        href={`/muchicard/${country.slug}`}
        className="col-span-2 lg:col-span-1 bg-card rounded-xl border border-card-edge p-3 sm:px-4 sm:py-4 shadow-card flex items-center justify-between gap-2 hover:border-primary/50 active:scale-[0.98] transition-all"
      >
        <div className="min-w-0 text-start">
          <div className="flex items-center gap-2">
            <CountryFlag slug={country.slug} label={country.nameHe} />
            <span className="font-heading text-sm sm:text-[15px] font-bold text-heading truncate">
              {country.nameHe}
            </span>
          </div>
          <div className="text-sm text-muted-foreground mt-1">
            {country.slug === "peru" && country.count < 20 ? (
              <>
                <Bdi>{country.count}</Bdi> לדוגמה (מתוך <Bdi>85+</Bdi>)
              </>
            ) : (
              <>
                <Bdi>{country.count}</Bdi> הטבות פעילות
              </>
            )}
          </div>
        </div>
        <ChevronLeft className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
      </Link>
    );
  };

  const unifiedSearchBar = (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const trimmed = searchQuery.trim();
        setQueryOverride(null);
        updateSearchParams({ q: trimmed || null });
      }}
      className="flex w-full md:w-[400px] lg:w-[440px] h-11 md:h-12 bg-background rounded-xl border border-card-edge shadow-card ps-3.5 pe-1.5 items-center justify-between gap-2 focus-within:border-primary transition-colors"
    >
      <div className="flex items-center gap-2.5 flex-1 min-w-0">
        <Search className="h-4 w-4 md:h-5 md:w-5 text-primary shrink-0" aria-hidden="true" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => handleSearchInputChange(e.target.value)}
          placeholder="חיפוש הוסטל, עיר או טרק בהטבות..."
          aria-label="חיפוש הטבות מוצ׳יקארד"
          className="w-full bg-transparent border-none p-0 text-sm text-heading placeholder:text-muted-foreground focus:ring-0 focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={handleClearSearch}
            aria-label="ניקוי חיפוש"
            className="flex h-11 w-11 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:text-heading cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
      <button
        type="submit"
        className="hidden sm:inline-flex items-center justify-center h-8 md:h-9 px-4 md:px-5 rounded-lg bg-primary text-primary-foreground text-sm font-bold hover:bg-primary-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
      >
        חיפוש
      </button>
    </form>
  );

  return (
    <div className="bg-background">
      <React.Suspense fallback={null}>
        <MuchicardHubSearchParamsSync onSync={setQueryString} />
      </React.Suspense>

      {/* 1. Navy Hero (Mobile Card / Desktop Full-Bleed with Member Card Preview) */}
      <div ref={heroRef}>
        <PageHeader
          variant="muchicard-hub"
          title="מוצ׳יקארד"
          badgeLabel="מועדון ההטבות של מוצ׳ילר"
          subtitle={
            <>
              כרטיס חבר דיגיטלי עם מעל <Bdi>800</Bdi> הנחות בהוסטלים, אטרקציות
              וטרקים ביבשת.
            </>
          }
          onJoinClick={() => setManualModalMode("new")}
          onRenewClick={() => setManualModalMode("renew")}
        />
      </div>

      {showStickyCta && (
        <div
          role="region"
          aria-label="הצטרפות מהירה למוצ׳יקארד"
          className="fixed inset-x-0 top-14 sm:top-16 z-30 border-b border-white/10 bg-vip-surface/[0.98] text-vip-foreground shadow-md backdrop-blur-md lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
            <div className="min-w-0 text-start">
              <p className="font-heading text-sm font-bold leading-tight text-white">
                מוצ׳יקארד · <Bdi>149</Bdi>{"\u00A0"}₪ לשנה
              </p>
              <p className="text-xs text-white/80 leading-snug">
                מעל <Bdi>800</Bdi> הנחות ביבשת
              </p>
            </div>
            <button
              type="button"
              onClick={() => setManualModalMode("new")}
              className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-vip-gold px-4 text-sm font-bold text-vip-gold-foreground transition-all hover:bg-vip-gold-hover active:scale-[0.98]"
            >
              הצטרפות
            </button>
          </div>
        </div>
      )}

      {/* 2. Editorial Value Band on White Surface (above countries grid) */}
      <SectionBand surface="white" ariaLabel="למה בכלל מוצ׳יקארד?">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-12 items-center">
          <div className="md:col-span-6 md:order-2">
            <div className="relative aspect-[2/1] md:aspect-[16/10] w-full overflow-hidden rounded-xl bg-surface">
              <Image
                src={MUCHICARD_TRAVELER_IMAGE.src}
                alt={MUCHICARD_TRAVELER_IMAGE.alt}
                fill
                placeholder="blur"
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-6 md:order-1 space-y-3 md:space-y-4 text-start">
            <h2 className="font-heading text-lg md:text-[28px] font-bold text-heading">
              למה בכלל מוצ׳יקארד?
            </h2>
            <p className="text-sm md:text-base text-foreground leading-relaxed">
              במקום לחפש קופונים או להתמקח בכל עיר מחדש, מציגים את הכרטיס בהוסטלים,
              בסוכנויות טרקים ובאוטובוסים ומקבלים את ההנחה ישר. כרטיס חבר שנתי ב-
              <Bdi>149</Bdi>{"\u00A0"}₪ שמחזיר את עצמו כבר בשבוע הראשון: <Bdi>10%-15%</Bdi>{" "}
              הנחה בהוסטלים, <Bdi>60-150</Bdi>{"\u00A0"}₪ חיסכון בטרקים ובאטרקציות וכרטיסי
              יציאה <Bdi>FlyOut</Bdi> חינם.
            </p>
            <ul className="hidden md:block space-y-2.5 pt-1">
              <li className="flex items-center gap-2 text-sm font-medium text-heading">
                <CheckCircle2
                  className="h-[18px] w-[18px] text-nature shrink-0"
                  aria-hidden="true"
                />
                <span>עובד גם אופליין בלי קליטה בטרקים</span>
              </li>
              <li className="flex items-center gap-2 text-sm font-medium text-heading">
                <CheckCircle2
                  className="h-[18px] w-[18px] text-nature shrink-0"
                  aria-hidden="true"
                />
                <span>
                  תקף לשנה מלאה ב-<Bdi>27</Bdi> יעדים בדרום ומרכז אמריקה
                </span>
              </li>
            </ul>
          </div>
        </div>
      </SectionBand>

      {/* 3. Countries Grid (or Live Search Results) on Surface */}
      <SectionBand surface="slate" ariaLabel="הנחות לפי מדינה">
        <div className="space-y-5 sm:space-y-8">
          <SectionHeading title="הנחות לפי מדינה" endSlot={unifiedSearchBar} />

          {q ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-heading text-sm sm:text-base font-bold text-heading">
                  {isSearching ? (
                    "מחפש הטבות..."
                  ) : searchError ? (
                    "שגיאה בטעינת תוצאות החיפוש"
                  ) : (
                    <>
                      נמצאו <Bdi>{searchResults.length}</Bdi> הטבות עבור &ldquo;{q}&rdquo;
                    </>
                  )}
                </p>
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="inline-flex min-h-11 sm:min-h-9 items-center gap-1 rounded-lg border border-card-edge bg-card px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary-soft transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>חזרה לכל המדינות</span>
                </button>
              </div>

              {searchError ? (
                <div
                  role="alert"
                  className="rounded-xl border border-danger-soft-border bg-danger-soft p-6 text-center space-y-3 shadow-card"
                >
                  <p className="text-sm font-medium text-danger-foreground">
                    לא הצלחנו לטעון את תוצאות החיפוש. בדקו את החיבור ונסו שוב.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchRetryTick((t) => t + 1)}
                    className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-primary-hover transition-colors cursor-pointer"
                  >
                    נסו שוב
                  </button>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  {searchResults.map((benefit) => (
                    <BusinessBenefitCard
                      key={benefit.id}
                      benefit={benefit}
                      onSelect={setSelectedBenefit}
                      showCity
                    />
                  ))}
                </div>
              ) : !isSearching ? (
                <div className="rounded-xl border border-card-edge bg-card p-6 text-center space-y-3 shadow-card">
                  <p className="text-sm font-medium text-muted-foreground">
                    לא נמצאו הטבות התואמות לחיפוש &ldquo;{q}&rdquo;.
                  </p>
                  {/כשר(?:ה|ות)?/.test(q) && (
                    <p className="text-sm text-foreground">
                      הטבות כשרות בארגנטינה ובמדינות נוספות יעלו לאתר בקרוב
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-primary-hover transition-colors cursor-pointer"
                  >
                    הצגת כל המדינות
                  </button>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="space-y-5 sm:space-y-6">
              <div className="space-y-4 lg:space-y-0 lg:flex lg:items-stretch lg:gap-8">
                {/* South America */}
                <div className="lg:w-[57%] space-y-2.5 sm:space-y-3">
                  <h3 className="font-heading text-sm font-bold text-muted-foreground text-start">
                    דרום אמריקה
                  </h3>
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
                    {southAmericaCards.map(renderCountryCard)}
                  </div>
                </div>

                {/* Thin Vertical Divider on Desktop */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block w-px bg-card-edge shrink-0"
                />

                {/* Central America */}
                <div className="lg:flex-1 space-y-2.5 sm:space-y-3 pt-1 lg:pt-0">
                  <h3 className="font-heading text-sm font-bold text-muted-foreground text-start">
                    מרכז אמריקה
                  </h3>
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    {centralAmericaCards.map(renderCountryCard)}
                  </div>
                </div>
              </div>

              <p className="lg:hidden text-sm text-muted-foreground text-start rounded-lg bg-background/70 border border-card-edge px-3.5 py-2.5 leading-relaxed">
                הכרטיס תקף במעל <Bdi>800</Bdi> הטבות ברחבי היבשת · הרשימה המלאה
                למדינות הנוספות תעלה לאתר בקרוב.
              </p>

              <div className="pt-1 text-center">
                <Link
                  href="/countries"
                  className="inline-flex min-h-11 sm:min-h-9 items-center gap-1 text-sm font-bold text-primary hover:underline"
                >
                  <span>
                    לכל <Bdi>27</Bdi> היעדים
                  </span>
                  <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </SectionBand>

      {/* 4. How It Works */}
      <SectionBand
        id="how-it-works"
        surface="white"
        ariaLabel="איך מממשים את ההנחות?"
        className="scroll-mt-32 md:scroll-mt-36 lg:scroll-mt-24"
      >
        <div className="space-y-5 md:space-y-7">
          <SectionHeading title="איך מממשים את ההנחות?" />

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3 md:gap-6">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div
                key={step.num}
                className="flex items-start gap-3 md:flex-col md:rounded-xl md:border md:border-card-edge md:bg-card md:p-6 md:shadow-card text-start"
              >
                <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-primary text-primary-foreground font-heading text-[15px] md:text-base font-bold flex items-center justify-center shrink-0">
                  {step.num}
                </div>
                <div>
                  <h3 className="font-heading text-[15px] md:text-[17px] font-bold text-heading">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-0.5 md:mt-1 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1 md:flex md:items-center md:justify-center md:gap-4">
            <span className="h-9 md:h-10 px-2 md:px-4 rounded-lg bg-primary-soft border border-primary-soft-border text-primary-soft-foreground text-xs md:text-sm font-bold shadow-card inline-flex items-center justify-center gap-1 md:gap-2 whitespace-nowrap">
              <WifiOff className="h-3.5 w-3.5 md:h-4 md:w-4 shrink-0" aria-hidden="true" />
              <span>עובד אופליין</span>
            </span>
            <span className="h-9 md:h-10 px-2 md:px-4 rounded-lg bg-nature-soft border border-nature-soft-border text-nature-soft-foreground text-xs md:text-sm font-bold shadow-card inline-flex items-center justify-center gap-1 md:gap-2 whitespace-nowrap">
              <BadgeCheck className="h-3.5 w-3.5 md:h-4 md:w-4 shrink-0" aria-hidden="true" />
              <span>
                <Bdi>0%</Bdi> עמלה
              </span>
            </span>
            <span className="h-9 md:h-10 px-2 md:px-4 rounded-lg bg-accent-soft border border-accent-soft-border text-accent-soft-foreground text-xs md:text-sm font-bold shadow-card inline-flex items-center justify-center gap-1 md:gap-2 whitespace-nowrap">
              <PlaneTakeoff className="h-3.5 w-3.5 md:h-4 md:w-4 shrink-0" aria-hidden="true" />
              <span>
                <Bdi>FlyOut</Bdi> חינם
              </span>
            </span>
          </div>
        </div>
      </SectionBand>

      {/* 5. FAQ + Bottom ActionBanner */}
      <SectionBand surface="slate" ariaLabel="שאלות נפוצות">
        <div className="space-y-5 md:space-y-6">
          <SectionHeading id="muchicard-faq-heading" title="שאלות נפוצות" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
            <div className="lg:col-span-7">
              <div className="bg-card rounded-xl border border-card-edge shadow-card divide-y divide-card-edge overflow-hidden h-full">
                {faqItems.map((item, idx) => (
                  <details
                    key={item.q}
                    open={idx === 0}
                    className="guide-disclosure group"
                  >
                    <summary className="flex w-full cursor-pointer items-center justify-between gap-4 p-4 sm:p-5 text-start select-none list-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary">
                      <span className="font-heading text-sm sm:text-[15px] font-bold text-heading">
                        {item.q}
                      </span>
                      <ChevronDown
                        className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 group-open:text-primary"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="px-4 pb-4 sm:px-5 sm:pb-5 text-sm text-muted-foreground leading-relaxed text-start">
                      {renderBidiText(item.a)}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            <div ref={bottomBannerRef} className="lg:col-span-5">
              <ActionBanner
                variant="vip"
                layout="stacked"
                badgeLabel="149 ₪ לשנה מלאה"
                title="עדיין אין לכם כרטיס מוצ׳יקארד בתוקף?"
                subtitle="הצטרפו עכשיו ותתחילו לחסוך מהלילה הראשון בהוסטלים, אטרקציות וטרקים."
                primaryAction={{
                  label: "להצטרפות והנפקת כרטיס",
                  onClick: () => setManualModalMode("new"),
                }}
                secondaryAction={{
                  label: "הארכת תוקף",
                  onClick: () => setManualModalMode("renew"),
                }}
                className="h-full"
              />
            </div>
          </div>
        </div>
      </SectionBand>

      {selectedBenefit && (
        <BusinessDetailSheet
          benefit={selectedBenefit}
          onClose={() => setSelectedBenefit(null)}
          onJoinMuchiCard={() => {
            setSelectedBenefit(null);
            setManualModalMode("new");
          }}
        />
      )}

      {activeModalMode && (
        <MuchicardSignupModal
          open={true}
          mode={activeModalMode}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
