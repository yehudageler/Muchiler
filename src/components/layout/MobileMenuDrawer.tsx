"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import {
  Award,
  ChevronDown,
  ChevronLeft,
  Compass,
  CreditCard,
  Globe2,
  Home,
  Search,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { NAV_PILLARS, type NavPillarId } from "@/data/navigation";
import { EASE_OUT } from "@/components/motion/MotionPrimitives";
import { Bdi } from "@/components/motion/MotionPrimitives";
import { useSearch } from "@/components/search/SearchProvider";
import { CountryFlag } from "@/components/ui/country-flag";
import { cn } from "@/lib/utils";

interface MobileMenuDrawerProps {
  open: boolean;
  onClose: () => void;
}

const PILLAR_ICONS: Record<NavPillarId, LucideIcon> = {
  countries: Globe2,
  tools: Compass,
  community: Users,
  muchicard: CreditCard,
};

const PILLAR_ICON_CLASSES: Record<NavPillarId, string> = {
  countries: "bg-primary-soft text-primary",
  tools: "bg-primary-soft text-primary",
  community: "bg-nature-soft text-nature",
  muchicard: "bg-accent-soft text-accent-soft-foreground",
};

export function MobileMenuDrawer({ open, onClose }: MobileMenuDrawerProps) {
  const { openSearch, prefetchSearchIndex } = useSearch();
  const [openPillarId, setOpenPillarId] = React.useState<NavPillarId | null>(null);
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const previousFocusRef = React.useRef<HTMLElement | null>(null);

  const handleClose = React.useCallback(() => {
    setOpenPillarId(null);
    onClose();
  }, [onClose]);

  // Stable handler so parent re-renders (inline onClose) never re-run the
  // open/close effect and bounce focus.
  const onEscapeClose = React.useEffectEvent(() => {
    handleClose();
  });

  // Capture the opener (hamburger) synchronously on open, before focus moves.
  React.useLayoutEffect(() => {
    if (!open) return;
    const active = document.activeElement;
    previousFocusRef.current =
      active instanceof HTMLElement && active !== document.body
        ? active
        : null;
  }, [open]);

  React.useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onEscapeClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null || el === document.activeElement);
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        const isInside =
          active instanceof Node && dialogRef.current.contains(active);

        if (e.shiftKey && (active === first || !isInside)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (active === last || !isInside)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);

      const previous = previousFocusRef.current;
      const target =
        previous && previous.isConnected
          ? previous
          : document.querySelector<HTMLElement>(
              'button[aria-haspopup="dialog"][aria-label="פתיחת תפריט ניווט"]'
            );
      previousFocusRef.current = null;
      target?.focus();
    };
  }, [open]);

  const handleSearchClick = () => {
    handleClose();
    requestAnimationFrame(() => openSearch());
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-hidden="true"
            onClick={handleClose}
            className="fixed inset-0 bg-heading/45 backdrop-blur-[2px]"
          />

          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="תפריט ניווט ראשי"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="fixed inset-0 flex h-dvh w-full flex-col bg-background text-heading"
          >
            {/* 1. Top Header */}
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-card-edge px-4">
              <Link
                href="/"
                onClick={handleClose}
                className="inline-flex items-center rounded-lg py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/muchiler-logo.webp"
                  alt="מוצ׳ילר"
                  width={254}
                  height={126}
                  loading="lazy"
                  decoding="async"
                  className="h-9 w-auto"
                />
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                aria-label="סגירת תפריט"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-muted text-heading hover:bg-surface-chip active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* 2. Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
              {/* Prominent Instant Search Trigger */}
              <div className="px-4 pt-4 pb-2 bg-background">
                <button
                  type="button"
                  onClick={handleSearchClick}
                  onPointerDown={prefetchSearchIndex}
                  className="flex h-11 w-full items-center gap-2.5 rounded-lg border border-card-edge bg-muted px-3.5 text-sm text-muted-foreground hover:border-primary/50 hover:bg-background transition-colors cursor-pointer text-start"
                >
                  <Search className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>חיפוש מדינה, הטבה או מדריך...</span>
                </button>
              </div>

              {/* Primary Accordion Navigation (All collapsed by default) */}
              <nav
                aria-label="ניווט מובייל מלא"
                className="px-4 pt-1 pb-2 divide-y divide-border"
              >
                <Link
                  href="/"
                  onClick={handleClose}
                  className="flex items-center gap-3 py-3.5 text-heading hover:text-primary transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary"
                  >
                    <Home className="h-4 w-4" />
                  </span>
                  <span className="font-heading text-base font-bold">דף הבית</span>
                </Link>

                {NAV_PILLARS.map((pillar) => {
                  const Icon = PILLAR_ICONS[pillar.id];
                  const isExpanded = openPillarId === pillar.id;
                  const isCountriesGrid = pillar.id === "countries";

                  return (
                    <div key={pillar.id} className="py-3.5">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setOpenPillarId((prev) =>
                            prev === pillar.id ? null : pillar.id
                          )
                        }
                        className="flex w-full items-center justify-between gap-3 text-start cursor-pointer"
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                              PILLAR_ICON_CLASSES[pillar.id]
                            )}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="flex flex-col min-w-0">
                            <span
                              className={cn(
                                "font-heading text-base font-bold leading-snug",
                                isExpanded ? "text-primary" : "text-heading"
                              )}
                            >
                              {pillar.label}
                            </span>
                            {!isExpanded && (
                              <span className="text-xs text-muted-foreground leading-snug mt-0.5 truncate">
                                {pillar.hint}
                              </span>
                            )}
                          </span>
                        </span>

                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            "h-4 w-4 shrink-0 transition-transform duration-150",
                            isExpanded
                              ? "rotate-180 text-primary"
                              : "text-muted-foreground"
                          )}
                        />
                      </button>

                      {isExpanded && (
                        <div className="mt-3 space-y-3">
                          {isCountriesGrid ? (
                            <div className="grid grid-cols-2 gap-2">
                              {pillar.groups
                                .flatMap((g) => g.links)
                                .map((item) => (
                                  <Link
                                    key={`${item.href}-${item.label}`}
                                    href={item.href}
                                    onClick={handleClose}
                                    className="flex min-h-11 items-center gap-2.5 rounded-lg border border-card-edge bg-background px-3 py-2.5 text-sm font-semibold text-heading hover:border-primary hover:bg-primary-soft/50 transition-colors"
                                  >
                                    {item.countrySlug && (
                                      <CountryFlag slug={item.countrySlug} />
                                    )}
                                    <span>{item.label}</span>
                                  </Link>
                                ))}
                            </div>
                          ) : (
                            pillar.groups.map((group, idx) => (
                              <div key={group.heading ?? idx} className="space-y-1">
                                {group.heading && (
                                  <div className="px-1 text-xs font-semibold text-muted-foreground">
                                    {group.heading}
                                  </div>
                                )}
                                <ul className="space-y-0.5">
                                  {group.links.map((item) => (
                                    <li key={`${item.href}-${item.label}`}>
                                      <Link
                                        href={item.href}
                                        onClick={handleClose}
                                        className="flex min-h-11 items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-heading hover:bg-surface transition-colors"
                                      >
                                        {item.countrySlug && (
                                          <CountryFlag slug={item.countrySlug} />
                                        )}
                                        <span>{item.label}</span>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))
                          )}

                          {pillar.footerLink && (
                            <Link
                              href={pillar.footerLink.href}
                              onClick={handleClose}
                              className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-primary hover:underline pt-0.5"
                            >
                              <span>{pillar.footerLink.label}</span>
                              <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              {/* Quiet Utility Footer Links */}
              <div className="px-4 py-2 mt-1 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Link
                  href="/about"
                  onClick={handleClose}
                  className="inline-flex min-h-11 items-center px-1 hover:text-primary transition-colors"
                >
                  אודות
                </Link>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <Link
                  href="/about#contact"
                  onClick={handleClose}
                  className="inline-flex min-h-11 items-center px-1 hover:text-primary transition-colors"
                >
                  צור קשר
                </Link>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <Link
                  href="/community#whatsapp"
                  onClick={handleClose}
                  className="inline-flex min-h-11 items-center px-1 hover:text-primary transition-colors"
                >
                  קבוצות וואטסאפ
                </Link>
              </div>
            </div>

            {/* 3. Sticky VIP Mini-Card Footer */}
            <div className="shrink-0 border-t border-card-edge bg-background px-4 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
              <div className="flex items-center justify-between gap-3 rounded-xl bg-vip-surface px-4 py-3.5">
                <div className="min-w-0 text-start">
                  <div className="flex items-center gap-1.5">
                    <Award className="h-4 w-4 text-vip-gold shrink-0" aria-hidden="true" />
                    <span className="font-heading text-[15px] font-bold text-white leading-tight">
                      מועדון מוצ׳יקארד
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-white/80 leading-snug">
                    מעל <Bdi>800</Bdi> הנחות · <Bdi>149</Bdi>{"\u00A0"}₪ לשנה
                  </p>
                </div>

                <Link
                  href="/muchicard?join=1"
                  onClick={handleClose}
                  className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-vip-gold px-4 font-heading text-sm font-bold text-vip-gold-foreground hover:bg-vip-gold-hover active:scale-[0.98] transition-all"
                >
                  הצטרפות
                </Link>
              </div>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
