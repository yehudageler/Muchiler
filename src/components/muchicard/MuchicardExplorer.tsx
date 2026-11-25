"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  CreditCard,
  ExternalLink,
  Languages,
  MessageCircle,
  Search,
  ShieldAlert,
  Sparkles,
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
];

const CATEGORY_FILTERS: { id: "all" | BenefitCategory; label: string }[] = [
  { id: "all", label: "הכל" },
  { id: "hostels", label: "לינה והוסטלים" },
  { id: "attractions", label: "אטרקציות וטרקים" },
  { id: "transport", label: "תחבורה ורכב" },
  { id: "carnival", label: "קרנבל" },
];

export function MuchicardExplorer({
  benefits,
  warnings,
}: MuchicardExplorerProps) {
  const searchParams = useSearchParams();
  const initialCountry = searchParams.get("country") || "all";
  const shouldOpenSignup = searchParams.get("signup") === "1";

  const [selectedCountry, setSelectedCountry] = React.useState<string>(() =>
    COUNTRY_FILTERS.some((c) => c.slug === initialCountry)
      ? initialCountry
      : "all"
  );
  const [selectedCity, setSelectedCity] = React.useState<string>("all");
  const [selectedCategory, setSelectedCategory] = React.useState<
    "all" | BenefitCategory
  >("all");
  const [hebrewOnly, setHebrewOnly] = React.useState<boolean>(false);
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const [signupOpen, setSignupOpen] = React.useState<boolean>(shouldOpenSignup);

  // Sync URL param changes (e.g. navigating from /countries/brazil -> /muchicard?country=brazil)
  React.useEffect(() => {
    const paramCountry = searchParams.get("country");
    if (paramCountry && COUNTRY_FILTERS.some((c) => c.slug === paramCountry)) {
      setSelectedCountry(paramCountry);
      setSelectedCity("all");
    }
    if (searchParams.get("signup") === "1") {
      setSignupOpen(true);
    }
  }, [searchParams]);

  // Dynamic cities for the chosen country
  const availableCities = React.useMemo(() => {
    const pool =
      selectedCountry === "all"
        ? benefits
        : benefits.filter((b) => b.countrySlug === selectedCountry);
    return Array.from(new Set(pool.map((b) => b.city)));
  }, [benefits, selectedCountry]);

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
      if (hebrewOnly && b.whatsappLang !== "he") {
        return false;
      }
      if (
        q &&
        !b.nameHe.includes(q) &&
        !b.nameEn.toLowerCase().includes(q) &&
        !b.city.includes(q) &&
        !b.description.includes(q)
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

  return (
    <div className="space-y-6">
      {/* Top Club Banner */}
      <div className="rounded-3xl bg-gradient-to-bl from-[#123d6b] via-[#1c5998] to-[#0f2f54] p-5 text-white shadow-md sm:p-7">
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

          <Button
            type="button"
            variant="accent"
            size="lg"
            onClick={() => setSignupOpen(true)}
            className="shrink-0 font-extrabold shadow-lg"
          >
            <CreditCard className="h-4 w-4" aria-hidden="true" />
            <span>הצטרפות והנפקת כרטיס VIP</span>
          </Button>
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
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="חיפוש חופשי: שם הוסטל, עיר (קוסקו, ריו, לימה), טרק, כשר..."
              aria-label="חיפוש בהטבות מוצ׳יקארד"
              className="h-11 w-full rounded-xl border border-border bg-background ps-10 pe-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={hebrewOnly}
            onClick={() => setHebrewOnly((prev) => !prev)}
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
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {COUNTRY_FILTERS.map((c) => {
              const active = selectedCountry === c.slug;
              return (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => {
                    setSelectedCountry(c.slug);
                    setSelectedCity("all");
                  }}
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

        {/* Dynamic City Pills + Category Pills */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold text-muted-foreground">
              עיר:
            </div>
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
              <button
                type="button"
                onClick={() => setSelectedCity("all")}
                className={`shrink-0 rounded-xl border px-3 py-1 text-xs font-bold transition cursor-pointer ${
                  selectedCity === "all"
                    ? "border-primary bg-primary-soft text-primary-soft-foreground"
                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                }`}
              >
                כל הערים
              </button>
              {availableCities.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setSelectedCity(city)}
                  className={`shrink-0 rounded-xl border px-3 py-1 text-xs font-bold transition cursor-pointer ${
                    selectedCity === city
                      ? "border-primary bg-primary-soft text-primary-soft-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] font-bold text-muted-foreground">
              קטגוריה:
            </div>
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {CATEGORY_FILTERS.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`shrink-0 rounded-xl border px-3 py-1 text-xs font-bold transition cursor-pointer ${
                    selectedCategory === cat.id
                      ? "border-primary bg-primary-soft text-primary-soft-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Contextual Safety & Blacklist Warnings (דיס-המלצות) */}
      {filteredWarnings.length > 0 && (
        <section
          aria-labelledby="warnings-heading"
          className="rounded-2xl border border-rose-300 bg-rose-50/90 p-4 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-rose-950">
              <ShieldAlert
                className="h-5 w-5 shrink-0 text-rose-700"
                aria-hidden="true"
              />
              <h2 id="warnings-heading" className="text-sm font-extrabold">
                אזהרות בטיחות ודיס-המלצות קהילה באזור שנבחר (
                {filteredWarnings.length})
              </h2>
            </div>
            <Badge variant="danger">מידע מציל כסף וחיים</Badge>
          </div>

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
        </section>
      )}

      {/* Results Count */}
      <div className="flex items-center justify-between px-1">
        <div className="text-xs sm:text-sm font-bold text-foreground">
          מציג {filteredBenefits.length} עסקים מומלצים בדמו (מתוך 800+ במועדון המלא)
        </div>
        {(selectedCountry !== "all" ||
          selectedCity !== "all" ||
          selectedCategory !== "all" ||
          hebrewOnly ||
          q) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCountry("all");
              setSelectedCity("all");
              setSelectedCategory("all");
              setHebrewOnly(false);
              setSearchQuery("");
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
              b.whatsappLang
            );

            const langLabel =
              b.whatsappLang === "he"
                ? "מענה בעברית 🇮🇱"
                : b.whatsappLang === "es"
                ? "וואטסאפ בספרדית"
                : "וואטסאפ באנגלית";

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
                    className="flex-1 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-whatsapp px-3.5 text-xs font-extrabold text-white hover:bg-whatsapp-hover transition"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>מימוש בוואטסאפ ({langLabel})</span>
                  </a>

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
        <Button
          type="button"
          variant="default"
          onClick={() => setSignupOpen(true)}
          className="shrink-0 font-extrabold"
        >
          פתיחת אשף הצטרפות וכרטיס VIP
        </Button>
      </Card>

      <MuchicardSignupModal
        open={signupOpen}
        onClose={() => setSignupOpen(false)}
      />
    </div>
  );
}
