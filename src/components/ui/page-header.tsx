"use client";

import * as React from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Award,
  CalendarCheck,
  Compass,
  PlaneTakeoff,
  RefreshCw,
  Search,
  WifiOff,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { VipSheenTrigger } from "@/components/motion/MotionPrimitives";
import { Bdi, renderBidiText } from "@/components/ui/bdi";
import { CountryFlag } from "@/components/ui/country-flag";

interface CheatSheetItem {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}

export type PageHeaderProps =
  | {
      variant: "muchicard-hub";
      title: string;
      subtitle: React.ReactNode;
      badgeLabel?: string;
      onJoinClick: () => void;
      onRenewClick: () => void;
      howItWorksHref?: string;
      mobileSearchSlot?: React.ReactNode;
    }
  | {
      variant: "muchicard-country";
      countrySlug: string;
      countryNameHe: string;
      backHref?: string;
      categories: { id: string; label: string }[];
      activeCategory: string;
      onCategoryChange: (id: string) => void;
      searchQuery: string;
      onSearchChange: (value: string) => void;
      searchOpen: boolean;
      onSearchToggle: () => void;
      countryGuideHref?: string;
    }
  | {
      variant: "country-guide";
      title: string;
      subtitle: string;
      lastUpdated?: string;
      breadcrumbs?: { label: string; href?: string }[];
      heroImage?: {
        src: StaticImageData | string;
        alt: string;
      } | null;
      cheatSheetItems?: CheatSheetItem[];
      cheatSheetAriaLabel?: string;
      tabs?: { id: string; label: string; href: string; isRoute?: boolean }[];
      activeTabId?: string;
    };

function CheatSheetCard({
  items,
  ariaLabel,
  className,
}: {
  items: CheatSheetItem[];
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <div
      aria-label={ariaLabel}
      className={cn(
        "rounded-xl bg-nature-soft border border-nature-soft-border p-3.5 md:p-5",
        className
      )}
    >
      <div className="grid grid-cols-2 gap-x-3 gap-y-3 md:gap-x-5 md:gap-y-4">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-start gap-2.5 md:gap-3 text-start min-w-0">
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-background flex items-center justify-center shrink-0 text-nature mt-0.5">
              {item.icon}
            </div>
            <div className="min-w-0">
              <div className="text-xs text-nature-muted leading-tight">{item.label}</div>
              <div className="font-heading text-sm md:text-[15px] font-bold text-nature-deep leading-snug mt-0.5">
                {item.value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Unified 3-variant PageHeader ("Wix Lego" pattern):
 * 1. "muchicard-hub": Navy VIP hero (card on mobile, full-bleed 2-col with VIP pass preview on desktop)
 * 2. "muchicard-country": Sticky white bar with back arrow, flag, single search icon, and 1 category chip row
 * 3. "country-guide": Clean photo Hero + Andes Green soft cheat-sheet + blue underline tab bar
 */
export function PageHeader(props: PageHeaderProps) {
  const searchInputRef = React.useRef<HTMLInputElement>(null);
  const countrySearchOpen =
    props.variant === "muchicard-country" ? props.searchOpen : false;

  React.useEffect(() => {
    if (countrySearchOpen) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [countrySearchOpen]);

  if (props.variant === "muchicard-hub") {
    return (
      <header className="bg-background pt-4 pb-5 md:pt-0 md:pb-0">
        <VipSheenTrigger immediate>
          <div className="vip-sheen-mobile-md relative overflow-hidden mx-4 rounded-xl bg-vip-surface border border-white/10 p-5 text-vip-foreground shadow-card md:mx-0 md:rounded-none md:border-x-0 md:border-t-0 md:border-b md:border-white/10 md:px-0 md:py-14 lg:py-16">
          <Compass
            aria-hidden="true"
            strokeWidth={1.25}
            className="pointer-events-none absolute -top-5 -end-5 h-28 w-28 text-white/[0.04] md:-top-10 md:-end-10 md:h-64 md:w-64 md:text-white/[0.03]"
          />

          <div className="relative z-10 md:mx-auto md:flex md:max-w-6xl md:items-center md:justify-between md:gap-10 md:px-6">
            <div className="space-y-3.5 md:max-w-[620px] md:flex-1 md:space-y-6 text-start">
              <div className="space-y-2 md:space-y-3.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 md:px-3 rounded-lg bg-vip-gold/15 border border-vip-gold/30 text-vip-gold text-xs md:text-[13px] font-bold">
                  <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{props.badgeLabel ?? "מועדון ההטבות של מוצ׳ילר"}</span>
                </span>

                <div className="space-y-1 md:space-y-2.5">
                  <h1 className="font-heading text-[26px] md:text-5xl font-bold leading-tight text-white">
                    {props.title}
                  </h1>
                  <p className="text-sm md:text-lg text-white/80 leading-relaxed">
                    {props.subtitle}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-0.5">
                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                  <button
                    type="button"
                    onClick={props.onJoinClick}
                    className="w-full sm:w-auto h-11 md:h-12 md:px-7 rounded-lg bg-vip-gold text-vip-gold-foreground text-[15px] font-bold hover:bg-vip-gold-hover active:scale-[0.98] transition-all text-center whitespace-nowrap cursor-pointer"
                  >
                    להצטרפות - <Bdi>149</Bdi>{"\u00A0"}₪ לשנה
                  </button>

                  <a
                    href={props.howItWorksHref ?? "#how-it-works"}
                    className="w-full sm:w-auto h-11 md:h-12 px-4 rounded-lg bg-white/10 border border-white/20 text-white text-sm font-semibold flex items-center justify-center gap-1.5 hover:bg-white/15 active:scale-[0.98] transition-all whitespace-nowrap"
                  >
                    <span>איך מממשים?</span>
                    <ArrowDown className="h-4 w-4 text-white/90 shrink-0" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={props.onRenewClick}
                    className="w-full sm:w-auto h-11 md:h-12 px-3.5 rounded-lg text-sm font-semibold text-white/90 hover:text-white hover:bg-white/10 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5 text-vip-gold shrink-0" aria-hidden="true" />
                    <span>הארכת תוקף</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-start gap-x-4 gap-y-1.5 text-xs text-white/90">
                  <span className="inline-flex items-center gap-1.5">
                    <PlaneTakeoff className="h-3.5 w-3.5 text-vip-gold shrink-0" aria-hidden="true" />
                    <span>
                      כולל כרטיסי יציאה <Bdi>FlyOut</Bdi> חינם (<Bdi>29</Bdi>{"\u00A0"}₪),{" "}
                      <Bdi>10%-15%</Bdi> הנחה בהוסטלים ו-<Bdi>60-150</Bdi>{"\u00A0"}₪ חיסכון בטרקים
                      ובאטרקציות
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Desktop Digital MuchiCard VIP Pass Preview */}
            <div className="hidden md:block w-[400px] lg:w-[440px] shrink-0">
              <div className="vip-sheen relative overflow-hidden rounded-xl bg-gradient-to-br from-vip-surface-mid to-vip-surface-deep border border-vip-gold/35 p-7 min-h-[214px] shadow-lg flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-white">
                    <Compass className="h-5 w-5 text-vip-gold shrink-0" aria-hidden="true" />
                    <span className="font-heading text-lg font-bold">מוצ׳יקארד</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-lg bg-vip-gold/15 border border-vip-gold/30 text-vip-gold text-xs font-bold">
                    חבר מועדון
                  </span>
                </div>

                <div className="space-y-1 text-start py-4">
                  <div className="text-xs text-white/90">כרטיס חבר דיגיטלי אישי</div>
                  <div className="font-heading text-2xl font-bold text-white">
                    דרום ומרכז אמריקה
                  </div>
                </div>

                <div className="pt-3.5 border-t border-white/10 flex items-center justify-between text-xs text-white/90">
                  <span className="inline-flex items-center gap-1.5">
                    <WifiOff className="h-4 w-4 text-vip-gold shrink-0" aria-hidden="true" />
                    <span>עובד אופליין</span>
                  </span>
                  <span>
                    <Bdi>800+</Bdi> הטבות
                  </span>
                </div>
              </div>
            </div>
          </div>
          </div>
        </VipSheenTrigger>

        {props.mobileSearchSlot && (
          <div className="px-4 pt-3.5 md:hidden">{props.mobileSearchSlot}</div>
        )}
      </header>
    );
  }

  if (props.variant === "muchicard-country") {
    const isSearchVisible = props.searchOpen || props.searchQuery.length > 0;

    return (
      <header className="sticky top-14 md:top-16 z-30 w-full bg-background border-b border-card-edge">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-center justify-between pt-3 pb-2.5 gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Link
                href={props.backHref ?? "/muchicard"}
                aria-label="חזרה למוצ׳יקארד"
                className="min-h-10 min-w-10 w-10 h-10 rounded-lg flex items-center justify-center text-heading hover:bg-surface active:scale-95 transition-all shrink-0"
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <CountryFlag slug={props.countrySlug} label={props.countryNameHe} />
              <h1 className="font-heading text-xl sm:text-2xl font-bold text-heading truncate">
                {props.countryNameHe}
              </h1>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {props.countryGuideHref && (
                <Link
                  href={props.countryGuideHref}
                  className="hidden sm:inline-flex h-9 items-center rounded-lg px-3 text-sm font-semibold text-primary hover:bg-primary-soft transition-colors"
                >
                  מדריך {props.countryNameHe}
                </Link>
              )}
              <button
                type="button"
                aria-label={isSearchVisible ? "סגירת חיפוש" : "חיפוש בהטבות המדינה"}
                aria-expanded={isSearchVisible}
                onClick={props.onSearchToggle}
                className={cn(
                  "min-h-10 min-w-10 w-10 h-10 rounded-lg flex items-center justify-center transition-colors cursor-pointer",
                  isSearchVisible
                    ? "bg-primary-soft text-primary"
                    : "text-heading hover:bg-surface"
                )}
              >
                <Search className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {isSearchVisible && (
            <div className="pb-2.5">
              <div className="relative flex items-center h-10 rounded-lg border border-card-edge bg-muted/60 focus-within:bg-background focus-within:border-primary transition-colors">
                <Search
                  className="pointer-events-none absolute start-3 h-4 w-4 text-primary"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={props.searchQuery}
                  onChange={(e) => props.onSearchChange(e.target.value)}
                  placeholder={`חיפוש הוסטל, עיר או טרק ב${props.countryNameHe}...`}
                  aria-label={`חיפוש הטבות ב${props.countryNameHe}`}
                  className="h-full w-full bg-transparent ps-9 pe-9 text-sm text-heading placeholder:text-muted-foreground focus:outline-none"
                />
                {props.searchQuery && (
                  <button
                    type="button"
                    aria-label="ניקוי חיפוש"
                    onClick={() => props.onSearchChange("")}
                    className="absolute end-2 rounded-md p-1 text-muted-foreground hover:text-heading cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}

          <div
            role="group"
            aria-label="סינון לפי קטגוריה"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3"
          >
            {props.categories.map((cat) => {
              const active = props.activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => props.onCategoryChange(cat.id)}
                  className={cn(
                    "min-h-10 h-10 sm:h-9 px-3 sm:px-3.5 rounded-lg border text-sm whitespace-nowrap shrink-0 active:scale-95 transition-all cursor-pointer",
                    active
                      ? "bg-primary border-primary text-primary-foreground font-bold"
                      : "bg-background border-card-edge text-muted-foreground font-medium hover:bg-surface hover:text-heading"
                  )}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>
    );
  }

  // variant === "country-guide"
  const hasCheatSheet = Boolean(
    props.cheatSheetItems && props.cheatSheetItems.length > 0
  );

  return (
    <div>
      {props.heroImage ? (
        <section
          aria-label={props.title}
          className="relative w-full min-h-[205px] h-[205px] md:h-[340px] overflow-hidden bg-vip-surface"
        >
          <Image
            src={props.heroImage.src}
            alt={props.heroImage.alt}
            fill
            preload
            fetchPriority="high"
            placeholder={
              typeof props.heroImage.src !== "string" ? "blur" : undefined
            }
            quality={75}
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="hero-scrim absolute inset-0"
          />

          <div className="relative z-10 h-full max-w-6xl mx-auto px-4 md:px-6 pb-4 md:pb-10 flex items-end justify-between gap-10">
            <div className="text-start text-white space-y-1 md:space-y-2 min-w-0">
              {props.breadcrumbs && props.breadcrumbs.length > 0 && (
                <div className="hidden md:flex items-center gap-2 text-[13px] text-white/80 font-medium">
                  {props.breadcrumbs.map((crumb, idx) => (
                    <React.Fragment key={crumb.label}>
                      {idx > 0 && <span aria-hidden="true">/</span>}
                      {crumb.href ? (
                        <Link
                          href={crumb.href}
                          className="hover:text-white transition-colors"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span className="text-white font-semibold">
                          {crumb.label}
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}
              <h1 className="font-heading text-[26px] md:text-5xl font-bold leading-tight">
                {props.title}
              </h1>
              <p className="text-sm md:text-lg text-white/90">{props.subtitle}</p>
              {props.lastUpdated && (
                <div className="mt-1 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-white/95 backdrop-blur-xs">
                  <CalendarCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>עודכן לאחרונה: {renderBidiText(props.lastUpdated)}</span>
                </div>
              )}
            </div>

            {hasCheatSheet && (
              <CheatSheetCard
                items={props.cheatSheetItems!}
                ariaLabel={props.cheatSheetAriaLabel}
                className="hidden md:block w-[440px] lg:w-[460px] shrink-0 shadow-[0_12px_28px_rgba(14,36,54,0.18)]"
              />
            )}
          </div>
        </section>
      ) : (
        <section
          aria-label={props.title}
          className="relative overflow-hidden border-b border-card-edge bg-surface py-8 md:py-14 text-heading"
        >
          <div className="max-w-6xl mx-auto px-4 md:px-6 space-y-2 text-start">
            {props.breadcrumbs && props.breadcrumbs.length > 0 && (
              <div className="hidden md:flex items-center gap-2 text-[13px] text-muted-foreground font-medium">
                {props.breadcrumbs.map((crumb, idx) => (
                  <React.Fragment key={crumb.label}>
                    {idx > 0 && <span aria-hidden="true">/</span>}
                    {crumb.href ? (
                      <Link
                        href={crumb.href}
                        className="hover:text-heading transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-heading font-semibold">
                        {crumb.label}
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}
            <h1 className="font-heading text-3xl md:text-5xl font-bold leading-tight text-heading">
              {props.title}
            </h1>
            <p className="text-sm md:text-lg text-muted-foreground">{props.subtitle}</p>
            {props.lastUpdated && (
              <div className="mt-1 inline-flex items-center gap-1.5 rounded-md border border-card-edge bg-background px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
                <CalendarCheck className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                <span>עודכן לאחרונה: {renderBidiText(props.lastUpdated)}</span>
              </div>
            )}
          </div>
        </section>
      )}

      {hasCheatSheet && (
        <div className="md:hidden px-4 mt-4 mb-2">
          <CheatSheetCard
            items={props.cheatSheetItems!}
            ariaLabel={props.cheatSheetAriaLabel}
            className="shadow-card"
          />
        </div>
      )}

      {props.tabs && props.tabs.length > 0 && (
        <nav
          aria-label="ניווט מהיר במדריך"
          className="sticky top-14 md:top-16 z-30 w-full bg-background border-b border-card-edge"
        >
          <div className="max-w-6xl mx-auto px-4 md:px-6 flex items-center gap-5 md:gap-8 overflow-x-auto no-scrollbar">
            {props.tabs.map((tab) => {
              const active = props.activeTabId === tab.id;
              const tabClass = cn(
                "inline-flex min-h-10 items-center py-2.5 md:py-3.5 border-b-2 text-sm whitespace-nowrap shrink-0 transition-colors",
                active
                  ? "border-primary text-primary font-bold"
                  : "border-transparent text-muted-foreground font-medium hover:text-heading"
              );

              if (tab.isRoute) {
                return (
                  <Link key={tab.id} href={tab.href} className={tabClass}>
                    {tab.label}
                  </Link>
                );
              }

              return (
                <a key={tab.id} href={tab.href} className={tabClass}>
                  {tab.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
