"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { CreditCard, Globe2, Home, Menu } from "lucide-react";
import { SPRING_SNAPPY } from "@/components/motion/MotionPrimitives";
import { MobileMenuDrawer } from "@/components/layout/MobileMenuDrawer";

const NAV_TABS = [
  { href: "/", label: "ראשי", icon: Home },
  { href: "/countries", label: "מדינות", icon: Globe2 },
  { href: "/muchicard", label: "מוצ׳יקארד", icon: CreditCard },
];

export function BottomNav() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const lastScrollY = React.useRef(0);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onScroll = () => {
      if (drawerOpen || mediaQuery.matches) {
        setHidden(false);
        return;
      }

      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      if (currentY <= 80) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
      } else if (delta < -4) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [drawerOpen]);

  const isVisible = drawerOpen || !hidden;
  const isMenuActive =
    drawerOpen ||
    pathname.startsWith("/tools") ||
    pathname.startsWith("/admin");

  return (
    <>
      <nav
        aria-label="ניווט מובייל תחתון"
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 backdrop-blur transition-transform duration-200 motion-reduce:transition-none md:hidden pb-[env(safe-area-inset-bottom)] ${
          isVisible
            ? "translate-y-0"
            : "translate-y-full pointer-events-none"
        }`}
      >
        <ul className="mx-auto grid max-w-lg grid-cols-4 px-2">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive =
              !drawerOpen &&
              (tab.href === "/"
                ? pathname === "/"
                : pathname === tab.href || pathname.startsWith(`${tab.href}/`));

            return (
              <li key={tab.href} className="flex justify-center">
                <Link
                  href={tab.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative flex min-h-[54px] w-full flex-col items-center justify-center gap-1 py-2.5 text-xs transition-colors ${
                    isActive
                      ? "font-bold text-primary"
                      : "font-medium text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="bottom-nav-active-bar"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                      className="absolute inset-x-4 top-0 h-0.5 rounded-full bg-primary"
                    />
                  )}
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={isActive ? 2.25 : 1.75}
                    aria-hidden="true"
                  />
                  <span>{tab.label}</span>
                </Link>
              </li>
            );
          })}

          <li className="flex justify-center">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-haspopup="dialog"
              className={`relative flex min-h-[54px] w-full flex-col items-center justify-center gap-1 py-2.5 text-xs transition-colors cursor-pointer ${
                isMenuActive
                  ? "font-bold text-primary"
                  : "font-medium text-muted-foreground hover:text-foreground"
              }`}
            >
              {isMenuActive && (
                <motion.span
                  layoutId="bottom-nav-active-bar"
                  transition={SPRING_SNAPPY}
                  aria-hidden="true"
                  className="absolute inset-x-4 top-0 h-0.5 rounded-full bg-primary"
                />
              )}
              <Menu
                className="h-5 w-5"
                strokeWidth={isMenuActive ? 2.25 : 1.75}
                aria-hidden="true"
              />
              <span>תפריט</span>
            </button>
          </li>
        </ul>
      </nav>

      <MobileMenuDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  );
}
