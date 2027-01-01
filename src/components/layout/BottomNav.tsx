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
  const listRef = React.useRef<HTMLUListElement>(null);
  const itemRefs = React.useRef(new Map<NavPillarId, HTMLLIElement>());
  const wasVisibleRef = React.useRef(false);
  const [indicator, setIndicator] = React.useState<{
    x: number;
    top: number;
    width: number;
    height: number;
    visible: boolean;
    animate: boolean;
  }>({ x: 0, top: 0, width: 0, height: 0, visible: false, animate: false });

  const activeTabId = React.useMemo(() => {
    const match = BOTTOM_NAV_TABS.find(
      (tab) => pathname === tab.href || pathname.startsWith(`${tab.href}/`)
    );
    return match?.id ?? null;
  }, [pathname]);

  const measureIndicator = React.useCallback(
    (allowAnimate: boolean) => {
      if (!activeTabId) {
        wasVisibleRef.current = false;
        setIndicator((prev) =>
          prev.visible ? { ...prev, visible: false, animate: false } : prev
        );
        return;
      }

      const list = listRef.current;
      const activeItem = itemRefs.current.get(activeTabId);
      if (!list || !activeItem) return;

      const listRect = list.getBoundingClientRect();
      const itemRect = activeItem.getBoundingClientRect();
      if (itemRect.width === 0) return;

      const shouldAnimate = allowAnimate && wasVisibleRef.current;
      wasVisibleRef.current = true;

      setIndicator({
        x: itemRect.left - listRect.left,
        top: itemRect.top - listRect.top,
        width: itemRect.width,
        height: itemRect.height,
        visible: true,
        animate: shouldAnimate,
      });
    },
    [activeTabId]
  );

  React.useLayoutEffect(() => {
    // Measure in the next frame so state updates happen in a callback (not
    // synchronously in the effect body) while the RTL slide still animates.
    const frameId = window.requestAnimationFrame(() => measureIndicator(true));
    return () => window.cancelAnimationFrame(frameId);
  }, [measureIndicator]);

  React.useEffect(() => {
    const list = listRef.current;
    if (!list || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      measureIndicator(false);
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, [measureIndicator]);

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
        "fixed inset-x-0 bottom-0 z-40 border-t border-card-edge bg-background/[0.98] backdrop-blur-md transition-transform duration-200 motion-reduce:transition-none md:hidden pb-[env(safe-area-inset-bottom)]",
        hidden ? "translate-y-full pointer-events-none" : "translate-y-0"
      )}
    >
      <ul
        ref={listRef}
        className="relative mx-auto grid max-w-lg grid-cols-4 gap-1 px-2 py-1.5"
      >
        {/* Physical left: 0 pairs with getBoundingClientRect().left offset in RTL */}
        <li
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute z-0 list-none rounded-lg bg-primary-soft motion-reduce:transition-none",
            indicator.animate &&
              "transition-[transform,width] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
          )}
          style={{
            left: 0,
            top: indicator.top,
            width: indicator.width,
            height: indicator.height,
            transform: `translate3d(${indicator.x}px, 0, 0)`,
            opacity: indicator.visible ? 1 : 0,
          }}
        />

        {BOTTOM_NAV_TABS.map((tab) => {
          const Icon = TAB_ICONS[tab.id];
          const isActive = activeTabId === tab.id;

          return (
            <li
              key={tab.id}
              ref={(node) => {
                if (node) {
                  itemRefs.current.set(tab.id, node);
                } else {
                  itemRefs.current.delete(tab.id);
                }
              }}
            >
              <Link
                href={tab.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative z-10 flex min-h-[50px] w-full flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-xs whitespace-nowrap transition-all active:scale-95",
                  isActive
                    ? indicator.visible
                      ? "font-bold text-primary"
                      : "bg-primary-soft font-bold text-primary"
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
