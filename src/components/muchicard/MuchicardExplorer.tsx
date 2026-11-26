"use client";

import * as React from "react";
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
  Sparkles,
  Star,
} from "lucide-react";
import type {
  BenefitCategory,
  MuchicardBenefit,
  SafetyWarning,
} from "@/types/muchiler";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MuchicardSignupModal } from "@/components/muchicard/MuchicardSignupModal";

interface MuchicardExplorerProps {
  benefits: MuchicardBenefit[];
  warnings: SafetyWarning[];
}

const COUNTRY_FILTERS = [
  { slug: "all", label: "כל המדינות", flag: "🌎" },
  { slug: "peru", label: "פרו", flag: "🇵🇪" },
  { slug: "colombia", label: "קולומביה", flag: "🇨🇴" },
  { slug: "argentina", label: "ארגנטינה", flag: "🇦🇷" },
  { slug: "brazil", label: "ברזיל", flag: "🇧🇷" },
  { slug: "mexico", label: "מקסיקו", flag: "🇲🇽" },
  { slug: "nicaragua", label: "ניקרגואה", flag: "🇳🇮" },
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
}: MuchicardExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Derive filter & modal states directly from URL searchParams (zero setState in useEffect!)
  const rawCountry = searchParams.get("country") || "all";
  const selectedCountry = COUNTRY_FILTERS.some((c) => c.slug === rawCountry)
    ? rawCountry
    : "all";

  const rawCategory = searchParams.get("category") || "all";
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
      : searchParams.get("signup") === "1"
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
    if (searchParams.has("signup") || searchParams.has("renew")) {
      updateSearchParams({ signup: null, renew: null });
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
    selectedCountry !== "all" ||
    selectedCity !== "all" ||
    selectedCategory !== "all" ||
    hebrewOnly ||
    Boolean(q);

  return (
    <div className="space-y-6">
      {/* Top Club Banner */}
      <div className="rounded-3xl bg-linear-to-bl from-banner-from via-banner-via to-banner-to p-5 text-white shadow-md sm:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-0.5 text-xs font-extrabold text-slate-950">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>800+ הנחות אמיתיות • 149 ₪ חד-פעמי לשנה</span>
            </div>
            <h1 className="text-2xl font-extrabold sm:text-3xl">
              אינדקס ההטבות החכם של מוצ׳יקארד
            </h1>
            <p className="max-w-2xl text-xs sm:text-sm text-white/85 leading-relaxed">
              במקום לגלול רשימות טקסט אינסופיות — סננו בשנייה לפי מדינה, עיר,
              קטגוריה או <strong>מענה בעברית</strong>, ושלחו הודעת וואטסאפ מוכנה
              לעסק.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <Button
              type="button"
              variant="accent"
              size="lg"
              onClick={() => setManualModalMode("new")}
              className="h-auto min-h-11 py-2.5 px-4 whitespace-nowrap font-extrabold shadow-lg"
            >
              <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>הצטרפות והנפקת כרטיס VIP</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => setManualModalMode("renew")}
              className="h-auto min-h-11 py-2.5 px-4 whitespace-nowrap border-white/30 bg-white/10 text-white hover:bg-white/20 font-bold"
            >
              הארכת תוקף
            </Button>
          </div>
        </div>
      </div>

      {/* Interactive Filter Console */}
      <Card className="p-4 sm:p-5 space-y-4">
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
              className="h-11 w-full rounded-xl border border-border bg-background ps-10 pe-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={hebrewOnly}
            onClick={() =>
              updateSearchParams({ he: hebrewOnly ? null : "1" })
            }
            className={`inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border px-4 text-xs font-extrabold transition cursor-pointer ${
              hebrewOnly
                ? "border-emerald-600 bg-emerald-600 text-white shadow-xs"
                : "border-border bg-background text-foreground hover:bg-muted"
            }`}
          >
            <Languages className="h-4 w-4" aria-hidden="true" />
            <span>מענה בעברית בוואטסאפ 🇮🇱</span>
          </button>
        </div>

        {/* Country Pills */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold text-muted-foreground">
            סינון לפי מדינה:
          </div>
          <div className="scroll-fade-x flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {COUNTRY_FILTERS.map((c) => {
              const active = selectedCountry === c.slug;
              return (
                <button
                  key={c.slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    updateSearchParams({
                      country: c.slug === "all" ? null : c.slug,
                      city: null,
                    })
                  }
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-foreground hover:bg-muted"
                  }`}
                >
                  <span aria-hidden="true">{c.flag}</span>
                  <span>{c.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic City Pills (only when country selected & >1 cities) + Category Pills */}
        <div
          className={`grid grid-cols-1 gap-3 ${
            showCityRow ? "md:grid-cols-2" : ""
          }`}
        >
          {showCityRow && (
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-muted-foreground">
                עיר:
              </div>
              <div className="scroll-fade-x flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                <button
                  type="button"
                  aria-pressed={selectedCity === "all"}
                  onClick={() => updateSearchParams({ city: null })}
                  className={`shrink-0 rounded-xl border px-3 py-1 text-xs font-bold transition cursor-pointer ${
                    selectedCity === "all"
                      ? "border-primary bg-primary-soft text-primary-soft-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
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
                      className={`shrink-0 rounded-xl border px-3 py-1 text-xs font-bold transition cursor-pointer ${
                        active
                          ? "border-primary bg-primary-soft text-primary-soft-foreground"
                          : "border-border bg-background text-muted-foreground hover:text-foreground"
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
            <div className="text-[11px] font-bold text-muted-foreground">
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
                        category: cat.id === "all" ? null : cat.id,
                      })
                    }
                    className={`shrink-0 rounded-xl border px-3 py-1 text-xs font-bold transition cursor-pointer ${
                      active
                        ? "border-primary bg-primary-soft text-primary-soft-foreground"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Card>

      {/* Contextual Safety & Blacklist Warnings (דיס-המלצות) — Collapsed 1-line banner by default */}
      {filteredWarnings.length > 0 && (
        <details
          open={warningMatchesQuery || manualWarningsOpen}
          onToggle={(e) => {
            if (!warningMatchesQuery) {
              setManualWarningsOpen(e.currentTarget.open);
            }
          }}
          className="guide-disclosure group rounded-2xl border border-rose-300 bg-rose-50/90"
        >
          <summary className="flex cursor-pointer items-center justify-between gap-2 px-4 py-3 text-rose-950 select-none">
            <span className="flex items-center gap-2 text-xs sm:text-sm font-extrabold">
              <ShieldAlert
                className="h-4 w-4 shrink-0 text-rose-700"
                aria-hidden="true"
              />
              <span>
                ⚠️ {filteredWarnings.length} אזהרות בטיחות ודיס-המלצות באזור זה —
                לחץ לפתיחה
              </span>
            </span>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-rose-700 transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>

          <div className="border-t border-rose-200/80 p-3.5 sm:p-4">
            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {filteredWarnings.map((warn) => (
                <div
                  key={warn.id}
                  className="rounded-xl border border-rose-200 bg-white p-3 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-rose-900 flex items-center gap-1">
                      <AlertTriangle
                        className="h-3.5 w-3.5 shrink-0 text-rose-600"
                        aria-hidden="true"
                      />
                      <span>{warn.title}</span>
                    </span>
                    <span className="text-[10px] font-bold text-rose-700 shrink-0">
                      {warn.countryNameHe} • {warn.city}
                    </span>
                  </div>
                  <p className="text-xs text-rose-950/85 leading-relaxed">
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
        <div className="text-xs sm:text-sm font-bold text-foreground">
          מציג {filteredBenefits.length} עסקים מומלצים בדמו (מתוך 800+ במועדון
          המלא)
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => {
              setQueryOverride(null);
              updateSearchParams({
                country: null,
                city: null,
                category: null,
                he: null,
                q: null,
              });
            }}
            className="text-xs font-bold text-primary hover:underline cursor-pointer"
          >
            נקה סינונים
          </button>
        )}
      </div>

      {/* Benefits Cards Grid */}
      {filteredBenefits.length === 0 ? (
        <Card className="p-8 text-center space-y-3">
          <div className="text-base font-extrabold text-foreground">
            לא נמצאו עסקים התואמים לסינון הנוכחי
          </div>
          <p className="text-xs text-muted-foreground">
            נסה לכבות את מתג &quot;מענה בעברית&quot; או לבחור &quot;כל הערים&quot;.
          </p>
        </Card>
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
              <Card
                key={b.id}
                className="flex flex-col justify-between p-4 sm:p-5 space-y-4 hover:border-primary/60 transition"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="secondary">
                        {b.countryNameHe} • {b.city}
                      </Badge>
                      <Badge variant="outline">{b.categoryLabel}</Badge>
                      {b.whatsappLang === "he" && (
                        <Badge variant="hebrew">מענה בעברית 🇮🇱</Badge>
                      )}
                      {b.isIsraeliFriendly && b.whatsappLang !== "he" && (
                        <Badge variant="secondary">אהוב על ישראלים</Badge>
                      )}
                      {b.isKosherFriendly && (
                        <Badge variant="outline">כשר / שבת</Badge>
                      )}
                    </div>

                    <Badge variant="accent" className="text-xs">
                      {b.discountBadge}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-base font-extrabold text-foreground">
                      {b.nameHe}
                    </h3>
                    <div className="text-xs font-medium text-muted-foreground">
                      {b.nameEn}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                    {b.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[160px] inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-whatsapp px-3.5 text-xs font-extrabold text-white hover:bg-whatsapp-hover transition whitespace-nowrap"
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
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 text-xs font-bold text-emerald-900 hover:bg-emerald-100 transition"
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
                      className="inline-flex h-10 items-center gap-1 rounded-xl border border-border bg-muted/60 px-3 text-xs font-bold text-foreground hover:bg-muted transition"
                    >
                      <Star className="h-3 w-3 text-amber-600" aria-hidden="true" />
                      <span>המלצות מטיילים</span>
                    </a>
                  )}

                  {b.entradaUrl && (
                    <a
                      href={b.entradaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1 rounded-xl border border-border bg-muted/60 px-3 text-xs font-bold text-foreground hover:bg-muted transition"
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
                      className="inline-flex h-10 items-center gap-1 rounded-xl border border-border bg-muted/60 px-3 text-xs font-bold text-foreground hover:bg-muted transition"
                    >
                      <span>Booking</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Persistent Join Card CTA */}
      <Card className="border-amber-300 bg-accent-soft/60 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="space-y-0.5 text-center sm:text-start">
          <div className="text-sm font-extrabold text-accent-soft-foreground">
            עדיין אין לך כרטיס מוצ׳יקארד בתוקף?
          </div>
          <p className="text-xs text-accent-soft-foreground/85">
            הצטרף עכשיו ב-149 ₪ לשנה (כולל כרטיסי יציאה חינם ב-FlyOut) ונסה את
            הדגמת הנפקת הכרטיס החי עם הסלפי שלך!
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Button
            type="button"
            variant="default"
            onClick={() => setManualModalMode("new")}
            className="font-extrabold"
          >
            פתיחת אשף הצטרפות וכרטיס VIP
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setManualModalMode("renew")}
            className="font-bold"
          >
            הארכת תוקף כרטיס
          </Button>
        </div>
      </Card>

      {/* Traveler Charter & FAQ */}
      <section aria-labelledby="muchicard-faq-heading" className="space-y-3 pt-2">
        <h2
          id="muchicard-faq-heading"
          className="text-lg font-extrabold text-foreground"
        >
          אמנת המטיילים ושאלות נפוצות
        </h2>
        <div className="space-y-2">
          {FAQ_ITEMS.map((item) => (
            <Card key={item.q} className="overflow-hidden">
              <details className="guide-disclosure group">
                <summary className="flex cursor-pointer items-center justify-between gap-2 p-4 text-sm font-extrabold text-foreground hover:bg-muted/50 transition select-none">
                  <span>{item.q}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="border-t border-border bg-background/50 p-4 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {item.a}
                </div>
              </details>
            </Card>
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
