"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CreditCard,
  Globe2,
  Luggage,
  Users,
  type LucideIcon,
} from "lucide-react";
import { BOTTOM_NAV_TABS, type NavPillarId } from "@/data/navigation";
import { cn } from "@/lib/utils";

const TAB_ICONS: Record<NavPillarId, LucideIcon> = {
  countries: Globe2,
  tools: Luggage,
  community: Users,
  muchicard: CreditCard,
};

export function BottomNav() {
  const pathname = usePathname();
  const [hidden, setHidden] = React.useState(false);
  const lastScrollY = React.useRef(0);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onScroll = () => {
      if (mediaQuery.matches) {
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
  }, []);

  return (
    <nav
      aria-label="ניווט מובייל תחתון"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-card-edge bg-background/95 backdrop-blur transition-transform duration-200 motion-reduce:transition-none md:hidden pb-[env(safe-area-inset-bottom)]",
        hidden ? "translate-y-full pointer-events-none" : "translate-y-0"
      )}
    >
      <ul className="mx-auto grid max-w-lg grid-cols-4 gap-1 px-2 py-1.5">
        {BOTTOM_NAV_TABS.map((tab) => {
          const Icon = TAB_ICONS[tab.id];
          const isActive =
            pathname === tab.href || pathname.startsWith(`${tab.href}/`);

          return (
            <li key={tab.id}>
              <Link
                href={tab.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex min-h-[50px] w-full flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-xs whitespace-nowrap transition-all active:scale-95",
                  isActive
                    ? "bg-primary-soft font-bold text-primary"
                    : "font-medium text-muted-foreground hover:bg-surface hover:text-heading"
                )}
              >
                <Icon
                  className="h-5 w-5 shrink-0"
                  strokeWidth={isActive ? 2.25 : 1.75}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
