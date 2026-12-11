"use client";

import * as React from "react";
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
import type { MuchicardBenefit } from "@/types/muchiler";
import { MUCHICARD_FAQ_ITEMS } from "@/data/muchicard";
import { HERO_ANDES_IMAGE } from "@/lib/country-images";
import { Bdi } from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/ui/page-header";
import { SectionBand, SectionHeading } from "@/components/ui/section-band";
import { CountryFlag } from "@/components/ui/country-flag";
import { BusinessBenefitCard } from "@/components/ui/info-card";
import { ActionBanner } from "@/components/ui/action-banner";
import { BusinessDetailSheet } from "@/components/ui/business-detail-sheet";
import { MuchicardSignupModal } from "@/components/muchicard/MuchicardSignupModal";

interface MuchicardHubClientProps {
  benefits: MuchicardBenefit[];
}

const SOUTH_AMERICA_CARDS = [
  { slug: "peru", nameHe: "פרו" },
  { slug: "colombia", nameHe: "קולומביה" },
  { slug: "brazil", nameHe: "ברזיל" },
  { slug: "argentina", nameHe: "ארגנטינה" },
  { slug: "chile", nameHe: "צ׳ילה" },
  { slug: "ecuador", nameHe: "אקוודור" },
] as const;

const CENTRAL_AMERICA_CARDS = [
  { slug: "mexico", nameHe: "מקסיקו" },
  { slug: "nicaragua", nameHe: "ניקרגואה" },
  { slug: "costa-rica", nameHe: "קוסטה ריקה" },
  { slug: "guatemala", nameHe: "גואטמלה" },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    num: 1,
    title: "מצטרפים ב-149 ₪ לשנה",
    description: "הרשמה קצרה ומהירה ללא התחייבות.",
  },
  {
    num: 2,
    title: "מקבלים כרטיס VIP דיגיטלי",
    description: "נשמר בטלפון ועובד גם ללא קליטה בהרים.",
  },
  {
    num: 3,
    title: "שולחים וואטסאפ ומקבלים הנחה",
    description: "הזמנה ישירה מול העסק · 0% עמלה מהעסקים.",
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

export function MuchicardHubClient({ benefits }: MuchicardHubClientProps) {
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

  const countsByCountry = React.useMemo(() => {
    const map = new Map<string, number>();
    for (const b of benefits) {
      map.set(b.countrySlug, (map.get(b.countrySlug) ?? 0) + 1);
    }
    return map;
  }, [benefits]);

  const q = searchQuery.trim().toLowerCase();
  const matchingBenefits = React.useMemo(() => {
    if (!q) return [];
    return benefits.filter((b) => {
      const kosherMatch =
        b.isKosherFriendly && (q.includes("כשר") || q.includes("שבת"));
      return (
        kosherMatch ||
        b.nameHe.toLowerCase().includes(q) ||
        b.nameEn.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q) ||
        b.countryNameHe.toLowerCase().includes(q) ||
        b.categoryLabel.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q)
      );
    });
  }, [benefits, q]);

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

  const renderCountryCard = (country: { slug: string; nameHe: string }) => {
    const count = countsByCountry.get(country.slug) ?? 0;
    const isActive = country.slug === "peru" && count > 0;

    if (!isActive) {
      return (
        <div
          key={country.slug}
          aria-disabled="true"
          className="bg-card/70 rounded-xl border border-card-edge/80 p-3 sm:px-4 sm:py-4 flex items-center justify-between gap-2 opacity-75 select-none"
        >
          <div className="min-w-0 text-start">
            <div className="flex items-center gap-2">
              <CountryFlag slug={country.slug} label={country.nameHe} />
              <span className="font-heading text-sm sm:text-[15px] font-bold text-heading truncate">
                {country.nameHe}
              </span>
            </div>
            <div className="text-xs sm:text-[13px] text-muted-foreground mt-1">
              <span className="font-semibold text-primary">בקרוב</span>
            </div>
          </div>
        </div>
      );
    }

    return (
      <Link
        key={country.slug}
        href={`/muchicard/${country.slug}`}
        className="bg-card rounded-xl border border-card-edge p-3 sm:px-4 sm:py-4 shadow-card flex items-center justify-between gap-2 hover:border-primary/50 active:scale-[0.98] transition-all"
      >
        <div className="min-w-0 text-start">
          <div className="flex items-center gap-2">
            <CountryFlag slug={country.slug} label={country.nameHe} />
            <span className="font-heading text-sm sm:text-[15px] font-bold text-heading truncate">
              {country.nameHe}
            </span>
          </div>
          <div className="text-xs sm:text-[13px] text-muted-foreground mt-1">
            <Bdi>{count}</Bdi> הטבות
          </div>
        </div>
        <ChevronLeft className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
      </Link>
    );
  };

  const mobileSearchInput = (
    <div className="relative flex items-center w-full h-11 bg-background rounded-lg border border-card-edge px-3 shadow-card focus-within:border-primary transition-colors">
      <Search className="h-4 w-4 text-primary me-2.5 shrink-0" aria-hidden="true" />
      <input
        type="search"
        value={searchQuery}
        onChange={(e) => handleSearchInputChange(e.target.value)}
        placeholder="חיפוש הוסטל, עיר, טרק או מדינה..."
        aria-label="חיפוש הטבות מוצ׳יקארד"
        className="w-full bg-transparent border-none p-0 text-sm text-heading placeholder:text-muted-foreground focus:ring-0 focus:outline-none"
      />
      {searchQuery && (
        <button
          type="button"
          onClick={handleClearSearch}
          aria-label="ניקוי חיפוש"
          className="ms-1 rounded-md p-1 text-muted-foreground hover:text-heading cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );

  const desktopSearchBar = (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const trimmed = searchQuery.trim();
        setQueryOverride(null);
        updateSearchParams({ q: trimmed || null });
      }}
      className="hidden md:flex w-[420px] lg:w-[440px] h-12 bg-background rounded-xl border border-card-edge shadow-card ps-3.5 pe-1.5 items-center justify-between gap-2 focus-within:border-primary transition-colors"
    >
      <div className="flex items-center gap-2.5 flex-1 min-w-0">
        <Search className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => handleSearchInputChange(e.target.value)}
          placeholder="חיפוש הוסטל, עיר, טרק או מדינה..."
          aria-label="חיפוש הטבות מוצ׳יקארד"
          className="w-full bg-transparent border-none p-0 text-sm text-heading placeholder:text-muted-foreground focus:ring-0 focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={handleClearSearch}
            aria-label="ניקוי חיפוש"
            className="rounded-md p-1 text-muted-foreground hover:text-heading cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
      <button
        type="submit"
        className="h-9 px-5 rounded-lg bg-primary text-primary-foreground text-sm font-bold hover:bg-primary-hover active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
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

      {/* 1. Navy VIP Hero (Mobile Card / Desktop Full-Bleed with VIP Pass Preview) */}
      <PageHeader
        variant="muchicard-hub"
        title="מוצ׳יקארד"
        badgeLabel="כרטיס ההנחות של מוצ׳ילר"
        subtitle={
          <>
            כרטיס חבר דיגיטלי עם מעל <Bdi>800</Bdi> הנחות בהוסטלים, אטרקציות
            וטרקים ביבשת.
          </>
        }
        onJoinClick={() => setManualModalMode("new")}
        onRenewClick={() => setManualModalMode("renew")}
        mobileSearchSlot={mobileSearchInput}
      />

      {/* 2. Countries 6+4 Grid (or Live Search Results) on #eaf2f8 Surface */}
      <SectionBand surface="slate" ariaLabel="הנחות לפי מדינה">
        <div className="space-y-5 sm:space-y-8">
          <SectionHeading title="הנחות לפי מדינה" endSlot={desktopSearchBar} />

          {q ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-heading text-sm sm:text-base font-bold text-heading">
                  נמצאו <Bdi>{matchingBenefits.length}</Bdi> הטבות עבור &ldquo;{searchQuery.trim()}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="inline-flex items-center gap-1 rounded-lg border border-card-edge bg-card px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary-soft transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>חזרה לכל המדינות</span>
                </button>
              </div>

              {matchingBenefits.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  {matchingBenefits.map((benefit) => (
                    <BusinessBenefitCard
                      key={benefit.id}
                      benefit={benefit}
                      onSelect={setSelectedBenefit}
                      showCity
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-card-edge bg-card p-6 text-center space-y-3 shadow-card">
                  <p className="text-sm font-medium text-muted-foreground">
                    לא נמצאו הטבות התואמות לחיפוש &ldquo;{searchQuery.trim()}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-primary-hover transition-colors cursor-pointer"
                  >
                    הצגת כל המדינות
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-5 sm:space-y-6">
              <div className="space-y-4 lg:space-y-0 lg:flex lg:items-stretch lg:gap-8">
                {/* South America (6 cards) */}
                <div className="lg:w-[57%] space-y-2.5 sm:space-y-3">
                  <h3 className="font-heading text-sm font-bold text-muted-foreground text-start">
                    דרום אמריקה
                  </h3>
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
                    {SOUTH_AMERICA_CARDS.map(renderCountryCard)}
                  </div>
                </div>

                {/* Thin Vertical Divider on Desktop */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block w-px bg-card-edge shrink-0"
                />

                {/* Central America (4 cards) */}
                <div className="lg:flex-1 space-y-2.5 sm:space-y-3 pt-1 lg:pt-0">
                  <h3 className="font-heading text-sm font-bold text-muted-foreground text-start">
                    מרכז אמריקה
                  </h3>
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    {CENTRAL_AMERICA_CARDS.map(renderCountryCard)}
                  </div>
                </div>
              </div>

              <div className="pt-1 text-center">
                <Link
                  href="/countries"
                  className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
                >
                  <span>
                    לכל <Bdi>27</Bdi> המדינות
                  </span>
                  <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </SectionBand>

      {/* 3. Editorial Value Band on White Surface */}
      <SectionBand surface="white" ariaLabel="למה בכלל מוצ׳יקארד?">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-12 items-center">
          <div className="md:col-span-6 md:order-2">
            <div className="relative aspect-[2/1] md:aspect-[16/10] w-full overflow-hidden rounded-xl bg-surface">
              <Image
                src={HERO_ANDES_IMAGE.src}
                alt="מטיילים בשביל הרים שטוף שמש באנדים בדרום אמריקה"
                fill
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
              במקום לחפש קופונים או להתמקח בכל עיר מחדש, מראים את הכרטיס
              בהוסטלים, סוכנויות טרקים ואוטובוסים ברחבי היבשת ומקבלים את ההנחה
              ישר. רוב המטיילים מחזירים את ה-<Bdi>149 ₪</Bdi> כבר בטרק הראשון או
              בשבוע הראשון בטיול.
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
                  תקף לשנה מלאה ב-<Bdi>27</Bdi> מדינות בדרום ומרכז אמריקה
                </span>
              </li>
            </ul>
          </div>
        </div>
      </SectionBand>

      {/* 4. How It Works (3 Steps + 3 Trust Badges) on #eaf2f8 Surface */}
      <SectionBand
        id="how-it-works"
        surface="slate"
        ariaLabel="איך מממשים את ההנחות?"
        className="scroll-mt-20"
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

      {/* 5. FAQ + Bottom VIP ActionBanner (7/5 Desktop Split) on White Surface */}
      <SectionBand surface="white" ariaLabel="שאלות נפוצות">
        <div className="space-y-5 md:space-y-6">
          <SectionHeading id="muchicard-faq-heading" title="שאלות נפוצות" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
            <div className="lg:col-span-7">
              <div className="bg-card rounded-xl border border-card-edge shadow-card divide-y divide-card-edge overflow-hidden h-full">
                {MUCHICARD_FAQ_ITEMS.map((item, idx) => (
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
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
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
