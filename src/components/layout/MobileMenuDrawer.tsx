"use client";

import * as React from "react";
import Link from "next/link";
import {
  CreditCard,
  Globe2,
  LayoutDashboard,
  PlaneTakeoff,
  Route,
  Users,
  X,
} from "lucide-react";

interface MobileMenuDrawerProps {
  open: boolean;
  onClose: () => void;
}

const SOUTH_AMERICA_COUNTRIES = [
  { href: "/countries/peru", label: "פרו" },
  { href: "/countries/brazil", label: "ברזיל" },
  { href: "/countries/argentina", label: "ארגנטינה" },
  { href: "/countries/colombia", label: "קולומביה" },
];

const CENTRAL_AMERICA_COUNTRIES = [
  { href: "/countries/mexico", label: "מקסיקו" },
  { href: "/countries/nicaragua", label: "ניקרגואה" },
];

const MUCHICARD_LINKS = [
  { href: "/muchicard", label: "כל ההנחות" },
  { href: "/muchicard/peru", label: "פרו" },
  { href: "/muchicard/brazil", label: "ברזיל" },
  { href: "/muchicard/argentina", label: "ארגנטינה" },
  { href: "/muchicard/colombia", label: "קולומביה" },
  { href: "/muchicard?renew=1", label: "הארכת תוקף" },
];

const BEFORE_FLIGHT_LINKS = [
  { href: "/tools#before-flight", label: "ביטוח נסיעות" },
  { href: "/tools#before-flight", label: "Max 1%" },
  { href: "/tools#before-flight", label: "FlyOut" },
  { href: "/tools#before-flight", label: "eSIM" },
  { href: "/tools#before-flight", label: "Magnus" },
];

const ON_THE_ROAD_LINKS = [
  { href: "/tools#on-the-road", label: "MuchiBus" },
  { href: "/tools#on-the-road", label: "Booking & Entrada" },
  { href: "/tools#on-the-road", label: "רופא עד ההוסטל" },
  { href: "/tools#on-the-road", label: "מחשבון מט״ח" },
];

const COMMUNITY_LINKS = [
  { href: "/tools#community", label: "קבוצות וואטסאפ ופייסבוק" },
  { href: "/tools#community", label: "מבזקי שטח" },
  { href: "/tools#community", label: "אודות וצור קשר" },
];

export function MobileMenuDrawer({ open, onClose }: MobileMenuDrawerProps) {
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  if (!open) {
    return (
      <dialog
        ref={dialogRef}
        aria-label="תפריט ניווט ראשי"
        className="hidden"
      />
    );
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="תפריט ניווט ראשי"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 m-0 h-dvh max-h-dvh w-full max-w-full bg-transparent p-0 backdrop:bg-foreground/45 backdrop:backdrop-blur-[2px]"
    >
      <div className="flex h-full w-full max-w-sm flex-col bg-white text-foreground shadow-2xl ms-auto">
        <div className="flex items-center justify-between border-b border-border px-4 py-3.5">
          <Link
            href="/"
            onClick={onClose}
            className="inline-flex items-center rounded-lg py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/muchiler-logo.png"
              alt="מוצ׳ילר"
              className="h-8 w-auto"
            />
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="סגירת תפריט"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-muted/70 text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="ניווט מובייל מלא"
          className="flex-1 overflow-y-auto px-4 py-4 space-y-5"
        >
          {/* Pillar 1: מדינות */}
          <section aria-labelledby="drawer-countries">
            <h2
              id="drawer-countries"
              className="mb-2.5 flex items-center gap-2 text-xs font-bold tracking-normal text-primary"
            >
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              <span>מדינות ומדריכים</span>
            </h2>
            <div className="space-y-2.5 ps-1">
              <div>
                <div className="mb-1.5 text-[11px] font-semibold text-muted-foreground">
                  דרום אמריקה
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {SOUTH_AMERICA_COUNTRIES.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className="rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground hover:bg-primary-soft hover:text-primary-soft-foreground transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-[11px] font-semibold text-muted-foreground">
                  מרכז אמריקה
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {CENTRAL_AMERICA_COUNTRIES.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className="rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground hover:bg-primary-soft hover:text-primary-soft-foreground transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <Link
                href="/countries"
                onClick={onClose}
                className="block rounded-lg bg-primary-soft px-3 py-2 text-center text-xs font-semibold text-primary-soft-foreground hover:opacity-90 transition-opacity"
              >
                לכל 27 המדינות
              </Link>
            </div>
          </section>

          {/* Pillar 2: מוצ׳יקארד */}
          <section
            aria-labelledby="drawer-muchicard"
            className="border-t border-border pt-4"
          >
            <h2
              id="drawer-muchicard"
              className="mb-2.5 flex items-center gap-2 text-xs font-bold tracking-normal text-primary"
            >
              <CreditCard className="h-4 w-4" aria-hidden="true" />
              <span>מוצ׳יקארד</span>
            </h2>
            <div className="grid grid-cols-2 gap-1.5 ps-1">
              {MUCHICARD_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground hover:bg-primary-soft hover:text-primary-soft-foreground transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </section>

          {/* Pillar 3: לפני הטיסה */}
          <section
            aria-labelledby="drawer-before-flight"
            className="border-t border-border pt-4"
          >
            <h2
              id="drawer-before-flight"
              className="mb-2 flex items-center gap-2 text-xs font-bold tracking-normal text-primary"
            >
              <PlaneTakeoff className="h-4 w-4" aria-hidden="true" />
              <span>לפני הטיסה</span>
            </h2>
            <ul className="space-y-0.5 ps-1">
              {BEFORE_FLIGHT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="block rounded-lg px-3 py-1.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Pillar 4: בשטח */}
          <section
            aria-labelledby="drawer-on-the-road"
            className="border-t border-border pt-4"
          >
            <h2
              id="drawer-on-the-road"
              className="mb-2 flex items-center gap-2 text-xs font-bold tracking-normal text-primary"
            >
              <Route className="h-4 w-4" aria-hidden="true" />
              <span>בשטח</span>
            </h2>
            <ul className="space-y-0.5 ps-1">
              {ON_THE_ROAD_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="block rounded-lg px-3 py-1.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Pillar 5: קהילה */}
          <section
            aria-labelledby="drawer-community"
            className="border-t border-border pt-4"
          >
            <h2
              id="drawer-community"
              className="mb-2 flex items-center gap-2 text-xs font-bold tracking-normal text-primary"
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>קהילה</span>
            </h2>
            <ul className="space-y-0.5 ps-1">
              {COMMUNITY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="block rounded-lg px-3 py-1.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </nav>

        {/* Discrete bottom admin demo link */}
        <div className="flex items-center justify-end border-t border-border bg-muted/60 px-4 py-3">
          <Link
            href="/admin"
            onClick={onClose}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground hover:bg-background hover:text-foreground transition-colors"
          >
            <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
            <span>תצוגת ניהול</span>
          </Link>
        </div>
      </div>
    </dialog>
  );
}
