"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import {
  ArrowRight,
  Compass,
  CreditCard,
  Globe2,
  Home,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { NAV_PILLARS, type NavPillarId } from "@/data/navigation";
import { EASE_OUT } from "@/components/motion/MotionPrimitives";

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

export function MobileMenuDrawer({ open, onClose }: MobileMenuDrawerProps) {
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);
  const previousFocusRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-hidden="true"
            onClick={onClose}
            className="fixed inset-0 bg-foreground/45 backdrop-blur-[2px]"
          />

          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="תפריט ניווט ראשי"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.26, ease: EASE_OUT }}
            className="fixed inset-y-0 end-0 flex h-dvh w-full max-w-sm flex-col bg-white text-foreground shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3.5">
              <Link
                href="/"
                onClick={onClose}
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
                  className="h-8 w-auto"
                />
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="סגירת תפריט"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-muted/70 text-foreground hover:bg-muted transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="ניווט מובייל מלא"
              className="flex-1 overflow-y-auto px-4 py-4 space-y-5"
            >
              <Link
                href="/"
                onClick={onClose}
                className="flex min-h-11 items-center gap-2.5 rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
              >
                <Home className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>דף הבית</span>
              </Link>

              {NAV_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id];
                const isGridPillar =
                  pillar.id === "countries" || pillar.id === "muchicard";

                return (
                  <section
                    key={pillar.id}
                    aria-labelledby={`drawer-${pillar.id}`}
                    className="border-t border-border pt-4"
                  >
                    <h2
                      id={`drawer-${pillar.id}`}
                      className="mb-2.5 flex items-center gap-2 text-xs font-bold tracking-normal text-primary"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{pillar.label}</span>
                    </h2>

                    <div className="space-y-3 ps-1">
                      {pillar.groups.map((group, idx) => (
                        <div key={group.heading ?? idx}>
                          {group.heading && (
                            <div className="mb-1.5 text-xs font-semibold text-muted-foreground">
                              {group.heading}
                            </div>
                          )}

                          {isGridPillar ? (
                            <div className="grid grid-cols-2 gap-1.5">
                              {group.links.map((item) => (
                                <Link
                                  key={`${item.href}-${item.label}`}
                                  href={item.href}
                                  onClick={onClose}
                                  className="flex min-h-11 items-center rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground hover:bg-primary-soft hover:text-primary-soft-foreground transition-colors"
                                >
                                  {item.label}
                                </Link>
                              ))}
                            </div>
                          ) : (
                            <ul className="space-y-0.5">
                              {group.links.map((item) => (
                                <li key={`${item.href}-${item.label}`}>
                                  <Link
                                    href={item.href}
                                    onClick={onClose}
                                    className="flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors"
                                  >
                                    {item.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}

                      {pillar.footerLink && (
                        <Link
                          href={pillar.footerLink.href}
                          onClick={onClose}
                          className="flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-primary-soft px-3 py-2 text-center text-xs font-semibold text-primary-soft-foreground hover:opacity-90 transition-opacity"
                        >
                          <span>{pillar.footerLink.label}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 rtl:rotate-180"
                            aria-hidden="true"
                          />
                        </Link>
                      )}
                    </div>
                  </section>
                );
              })}
            </nav>

            <div className="shrink-0 border-t border-border bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <Link
                href="/muchicard?join=1"
                onClick={onClose}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-vip-surface px-4 py-2.5 text-sm font-bold text-vip-gold hover:opacity-95 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                <span>הצטרפות למועדון מוצ׳יקארד VIP</span>
              </Link>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
