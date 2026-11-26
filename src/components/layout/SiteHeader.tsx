"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  CreditCard,
  LayoutDashboard,
  Search,
} from "lucide-react";
import type { QuickSearchItem } from "@/types/muchiler";
import { ThemeSwitcher } from "@/components/layout/ThemeSwitcher";
import { QuickSearchModal } from "@/components/layout/QuickSearchModal";

const DESKTOP_LINKS = [
  { href: "/", label: "ראשי" },
  { href: "/countries", label: "מדינות ומדריכים" },
  { href: "/muchicard", label: "מועדון מוצ׳יקארד" },
  { href: "/tools", label: "כלים וקהילות" },
];

interface SiteHeaderProps {
  searchItems: QuickSearchItem[];
}

export function SiteHeader({ searchItems }: SiteHeaderProps) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = React.useState(false);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3.5 sm:h-16 sm:px-6">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 rounded-xl py-1 focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <div className="text-base font-extrabold tracking-tight text-foreground sm:text-lg">
                מוצ׳ילר
              </div>
              <div className="text-[10px] font-medium text-muted-foreground">
                דרום ומרכז אמריקה
              </div>
            </div>
          </Link>

          <nav
            aria-label="ניווט ראשי"
            className="hidden md:flex items-center gap-1"
          >
            {DESKTOP_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-xl px-3.5 py-2 text-sm transition ${
                    isActive
                      ? "bg-primary-soft font-bold text-primary-soft-foreground underline decoration-2 underline-offset-4"
                      : "font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="חיפוש מהיר באתר"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border bg-muted/60 px-2.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition cursor-pointer"
            >
              <Search className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="hidden sm:inline">חיפוש יעד או הטבה...</span>
              <kbd
                dir="ltr"
                className="hidden lg:inline-flex rounded border border-border bg-card px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground"
              >
                ⌘K
              </kbd>
            </button>

            <ThemeSwitcher />

            <Link
              href="/admin"
              title="תצוגת לוח ניהול לבעלי האתר"
              aria-label="תצוגת לוח ניהול לבעלי האתר"
              aria-current={pathname === "/admin" ? "page" : undefined}
              className={`inline-flex h-9 items-center gap-1 rounded-xl border px-2.5 text-xs font-bold transition ${
                pathname === "/admin"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">ניהול</span>
            </Link>

            {/* Shown on sm+ only so 390px mobile header stays spacious (mobile has center BottomNav MuchiCard tab) */}
            <Link
              href="/muchicard"
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-xl bg-accent px-3 text-xs font-extrabold text-accent-foreground shadow-xs hover:bg-accent-hover transition"
            >
              <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
              <span>מוצ׳יקארד</span>
            </Link>
          </div>
        </div>
      </header>

      <QuickSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        items={searchItems}
      />
    </>
  );
}
