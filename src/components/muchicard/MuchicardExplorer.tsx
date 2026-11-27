"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ChevronDown,
  CreditCard,
  ExternalLink,
  Languages,
  MessageCircle,
  Search,
  ShieldAlert,
  Star,
} from "lucide-react";
import type {
  BenefitCategory,
  MuchicardBenefit,
  SafetyWarning,
} from "@/types/muchiler";
import { buildWhatsAppUrl } from "@/lib/utils";
import { MuchicardSignupModal } from "@/components/muchicard/MuchicardSignupModal";

interface MuchicardExplorerProps {
  benefits: MuchicardBenefit[];
  warnings: SafetyWarning[];
  initialCountry?: string;
  routeMode?: "query" | "path";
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
  { id: "all", label: "הכל" },
  { id: "hostels", label: "לינה והוסטלים" },
  { id: "attractions", label: "אטרקציות וטרקים" },
  { id: "transport", label: "תחבורה ורכב" },
  { id: "carnival", label: "קרנבל" },
];

const FAQ_ITEMS = [
  {
    q: "אמנת המטיילים: 0% עמלה מהעסקים (אובייקטיביות מלאה)",
    a: "מוצ׳ילר לא גובה עמלה או תשלום מבעלי הוסטלים, טרקים וסוכנויות כדי להיכלל באינדקס. כל עסק נבחר אך ורק על פי המלצות אמיתיות של מטיילים והתחייבות להטבה הוגנת לחברי המועדון.",
  },
  {
    q: "שימוש אופליין בהרים וללא קליטה סלולרית",
    a: "מיד עם הנפקת הכרטיס הדיגיטלי באשף ההצטרפות תוכלו להוריד אותו כקובץ PNG ברזולוציה מלאה לגלריית התמונות בטלפון — ולהציג בקבלה גם כשאין אינטרנט.",
  },
  {
    q: "כרטיסי יציאה חינם דרך שירות FlyOut",
    a: "כל חבר מועדון מוצ׳יקארד בתוקף זכאי להפקת כרטיסי יציאה חוקיים לצ׳ק-אין בטיסות ומעברי גבול דרך FlyOut בחינם (במקום 29 ₪ לכרטיס).",
  },
  {
    q: "איך מאריכים את תוקף הכרטיס לשנה נוספת?",
    a: "הכרטיס תקף ל-12 חודשים מיום ההנפקה. לקראת סיום השנה או לקראת טיול חדש ניתן להאריך את התוקף ישירות אונליין באותה עלות שנתית של 149 ₪.",
  },
];

export function MuchicardExplorer({
  benefits,
  warnings,
  initialCountry = "all",
  routeMode = "query",
}: MuchicardExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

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
  const [manualWarningsOpen, setManualWarningsOpen] = React.useState(false);

  const urlModalMode: "new" | "renew" | null =
    searchParams.get("renew") === "1"
      ? "renew"
      : searchParams.get("join") === "1" || searchParams.get("signup") === "1"
      ? "new"
      : null;
  const activeModalMode = manualModalMode ?? urlModalMode;

  const updateSearchParams = React.useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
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
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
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

  const filteredWarnings = React.useMemo(() => {
    return warnings.filter((w) => {
      if (selectedCountry !== "all" && w.countrySlug !== selectedCountry) {
        return false;
      }
      if (selectedCity !== "all" && w.city !== selectedCity) {
        return false;
      }
      return true;
    });
  }, [warnings, selectedCountry, selectedCity]);

  const warningMatchesQuery = React.useMemo(() => {
    if (!q) return false;
    return filteredWarnings.some(
      (w) =>
        w.title.toLowerCase().includes(q) ||
        w.city.toLowerCase().includes(q) ||
        w.details.toLowerCase().includes(q)
    );
  }, [filteredWarnings, q]);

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

  return (
    <div className="space-y-6">
      {/* Calm Solid Navy VIP Conversion Strip */}
      <header className="rounded-xl bg-vip-surface px-5 py-5 text-vip-foreground sm:px-7 sm:py-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-vip-gold">
              0% עמלה מהעסקים · 149 ₪ לשנה
            </div>
            <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl">
              {headingTitle}
            </h1>
            <p className="text-xs text-vip-foreground/80 sm:text-sm">
              800+ הנחות מאומתות בהוסטלים, אטרקציות, טרקים וטיסות ביבשת
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setManualModalMode("new")}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-vip-gold px-4 text-sm font-bold text-vip-gold-foreground transition hover:bg-vip-gold-hover whitespace-nowrap"
            >
              <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>להצטרפות</span>
            </button>

            <div className="flex items-center gap-3 text-xs font-medium text-vip-foreground/80">
              <a
                href="#muchicard-faq-heading"
                className="transition hover:text-vip-foreground whitespace-nowrap"
              >
                איך זה עובד?
              </a>
              <span aria-hidden="true" className="text-vip-foreground/30">
                ·
              </span>
              <button
                type="button"
                onClick={() => setManualModalMode("renew")}
                className="cursor-pointer transition hover:text-vip-foreground whitespace-nowrap"
              >
                הארכת תוקף
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Interactive Filter Console */}
      <div className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
        {/* Search + Hebrew Toggle Row */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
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
              placeholder="חיפוש חופשי: שם הוסטל, עיר (קוסקו, ריו, לימה), טרק, כשר..."
              aria-label="חיפוש בהטבות מוצ׳יקארד"
              className="h-11 w-full rounded-lg border border-border bg-background ps-10 pe-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={hebrewOnly}
            onClick={() =>
              updateSearchParams({ he: hebrewOnly ? null : "1" })
            }
            className={`inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 text-xs font-bold transition ${
              hebrewOnly
                ? "border-nature bg-nature text-nature-foreground"
                : "border-nature/25 bg-nature-soft text-nature-soft-foreground hover:border-nature/50"
            }`}
          >
            <Languages className="h-4 w-4" aria-hidden="true" />
            <span>מענה בעברית בוואטסאפ</span>
          </button>
        </div>

        {/* Country Filters — 1:1 SEO Route Navigation */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-semibold text-muted-foreground">
            סינון לפי מדינה:
          </div>
          <div className="scroll-fade-x flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {COUNTRY_FILTERS.map((c) => {
              const active = selectedCountry === c.slug;
              const href =
                c.slug === "all" ? "/muchicard" : `/muchicard/${c.slug}`;
              return (
                <Link
                  key={c.slug}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex shrink-0 items-center rounded-lg px-3.5 py-1.5 text-xs transition ${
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

        {/* Dynamic City Chips (only when country selected & >1 cities) + Category Chips */}
        <div
          className={`grid grid-cols-1 gap-3 ${
            showCityRow ? "md:grid-cols-2" : ""
          }`}
        >
          {showCityRow && (
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold text-muted-foreground">
                עיר:
              </div>
              <div className="scroll-fade-x flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                <button
                  type="button"
                  aria-pressed={selectedCity === "all"}
                  onClick={() => updateSearchParams({ city: null })}
                  className={`shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-xs transition ${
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
                      className={`shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-xs transition ${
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

          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold text-muted-foreground">
              קטגוריה:
            </div>
            <div className="scroll-fade-x flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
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
                    className={`shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-xs transition ${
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
        </div>
      </div>

      {/* Contextual Safety & Blacklist Warnings (דיס-המלצות) — Collapsed 1-line banner by default */}
      {filteredWarnings.length > 0 && (
        <details
          open={warningMatchesQuery || manualWarningsOpen}
          onToggle={(e) => {
            if (!warningMatchesQuery) {
              setManualWarningsOpen(e.currentTarget.open);
            }
          }}
          className="guide-disclosure group rounded-xl border border-danger/30 bg-danger-soft"
        >
          <summary className="flex cursor-pointer items-center justify-between gap-2 px-4 py-3 text-danger-foreground select-none">
            <span className="flex items-center gap-2 text-xs font-bold sm:text-sm">
              <ShieldAlert
                className="h-4 w-4 shrink-0 text-danger"
                aria-hidden="true"
              />
              <span>
                {filteredWarnings.length} אזהרות בטיחות ודיס-המלצות באזור זה —
                לחץ לפתיחה
              </span>
            </span>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-danger transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>

          <div className="border-t border-danger/20 p-3.5 sm:p-4">
            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {filteredWarnings.map((warn) => (
                <div
                  key={warn.id}
                  className="space-y-1 rounded-lg border border-danger/20 bg-card p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1 text-xs font-bold text-danger-foreground">
                      <AlertTriangle
                        className="h-3.5 w-3.5 shrink-0 text-danger"
                        aria-hidden="true"
                      />
                      <span>{warn.title}</span>
                    </span>
                    <span className="shrink-0 text-[11px] font-medium text-danger">
                      {warn.countryNameHe} · {warn.city}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-foreground/85">
                    {warn.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </details>
      )}

      {/* Results Count */}
      <div className="flex items-center justify-between px-1">
        <div className="text-xs font-semibold text-foreground sm:text-sm">
          מציג {filteredBenefits.length} עסקים מומלצים בדמו (מתוך 800+ במועדון
          המלא)
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => {
              setQueryOverride(null);
              updateSearchParams({
                country:
                  routeMode === "query" ? null : searchParams.get("country"),
                city: null,
                cat: null,
                category: null,
                he: null,
                q: null,
              });
            }}
            className="cursor-pointer text-xs font-bold text-primary hover:underline"
          >
            נקה סינונים
          </button>
        )}
      </div>

      {/* Benefits Clean Panels */}
      {filteredBenefits.length === 0 ? (
        <div className="space-y-3 rounded-xl border border-border bg-card p-8 text-center">
          <div className="text-base font-bold text-foreground">
            לא נמצאו עסקים התואמים לסינון הנוכחי
          </div>
          <p className="text-xs text-muted-foreground">
            נסה לכבות את מתג &quot;מענה בעברית&quot; או לבחור &quot;כל הערים&quot;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredBenefits.map((b) => {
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

            return (
              <article
                key={b.id}
                className="flex flex-col justify-between space-y-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50 sm:p-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-xs font-medium text-muted-foreground">
                      {b.countryNameHe} · {b.city} · {b.categoryLabel}
                    </div>
                    <span className="shrink-0 rounded-md bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-accent-soft-foreground">
                      {b.discountBadge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold leading-snug text-foreground sm:text-lg">
                      {b.nameHe}
                    </h3>
                    <div className="text-xs font-medium text-muted-foreground">
                      {b.nameEn}
                    </div>
                  </div>

                  {(b.whatsappLang === "he" ||
                    b.isKosherFriendly ||
                    b.isIsraeliFriendly) && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {b.whatsappLang === "he" && (
                        <span className="rounded-md bg-nature-soft px-2 py-0.5 text-xs font-semibold text-nature-soft-foreground">
                          מענה בעברית
                        </span>
                      )}
                      {b.isIsraeliFriendly && b.whatsappLang !== "he" && (
                        <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                          אהוב על ישראלים
                        </span>
                      )}
                      {b.isKosherFriendly && (
                        <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                          כשר / שבת
                        </span>
                      )}
                    </div>
                  )}

                  <p className="text-sm leading-relaxed text-foreground/90">
                    {b.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 flex-1 min-w-[160px] items-center justify-center gap-2 rounded-lg bg-nature px-3.5 text-xs font-bold text-nature-foreground transition hover:bg-nature-hover whitespace-nowrap"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>מימוש הטבה בוואטסאפ</span>
                  </a>

                  {secondaryWaUrl && (
                    <a
                      href={secondaryWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-nature-soft px-3 text-xs font-semibold text-nature-soft-foreground transition hover:opacity-90"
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
                      className="inline-flex h-10 items-center gap-1 rounded-lg border border-border bg-background px-3 text-xs font-semibold text-foreground transition hover:bg-muted"
                    >
                      <Star
                        className="h-3 w-3 text-vip-gold"
                        aria-hidden="true"
                      />
                      <span>המלצות מטיילים</span>
                    </a>
                  )}

                  {b.entradaUrl && (
                    <a
                      href={b.entradaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1 rounded-lg border border-border bg-background px-3 text-xs font-semibold text-foreground transition hover:bg-muted"
                    >
                      <span>Entrada</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}

                  {b.bookingUrl && (
                    <a
                      href={b.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1 rounded-lg border border-border bg-background px-3 text-xs font-semibold text-foreground transition hover:bg-muted"
                    >
                      <span>Booking</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Persistent Join Card CTA */}
      <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-border bg-muted p-5 sm:flex-row">
        <div className="space-y-0.5 text-center sm:text-start">
          <div className="text-sm font-bold text-foreground">
            עדיין אין לך כרטיס מוצ׳יקארד בתוקף?
          </div>
          <p className="text-xs text-muted-foreground">
            הצטרף עכשיו ב-149 ₪ לשנה (כולל כרטיסי יציאה חינם ב-FlyOut) ונסה את
            הדגמת הנפקת הכרטיס החי עם הסלפי שלך.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setManualModalMode("new")}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-vip-surface px-4 text-xs font-bold text-vip-gold transition hover:opacity-95"
          >
            פתיחת אשף הצטרפות וכרטיס VIP
          </button>
          <button
            type="button"
            onClick={() => setManualModalMode("renew")}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-card px-4 text-xs font-semibold text-foreground transition hover:bg-background"
          >
            הארכת תוקף כרטיס
          </button>
        </div>
      </div>

      {/* Traveler Charter & FAQ */}
      <section aria-labelledby="muchicard-faq-heading" className="space-y-3 pt-2">
        <h2
          id="muchicard-faq-heading"
          className="text-xl font-bold text-foreground"
        >
          אמנת המטיילים ושאלות נפוצות
        </h2>
        <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q} className="guide-disclosure group">
              <summary className="flex cursor-pointer items-center justify-between gap-2 p-4 text-sm font-bold text-foreground transition hover:bg-muted/60 select-none">
                <span>{item.q}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="border-t border-border bg-muted/40 p-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      <MuchicardSignupModal
        open={activeModalMode !== null}
        mode={activeModalMode ?? "new"}
        onClose={handleCloseModal}
      />
    </div>
  );
}
