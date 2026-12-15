"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface StickySectionTab {
  id: string;
  label: string;
}

interface StickySectionTabsProps {
  tabs: StickySectionTab[];
  ariaLabel: string;
  className?: string;
}

/**
 * Sticky underline tab bar with IntersectionObserver ScrollSpy so the active
 * tab always tracks the visible section on scroll without clipping on mobile.
 */
export function StickySectionTabs({
  tabs,
  ariaLabel,
  className,
}: StickySectionTabsProps) {
  const [activeId, setActiveId] = React.useState(tabs[0]?.id ?? "");
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const tabRefs = React.useRef(new Map<string, HTMLAnchorElement>());
  const [indicator, setIndicator] = React.useState<{
    x: number;
    width: number;
    ready: boolean;
    animate: boolean;
  }>({ x: 0, width: 0, ready: false, animate: false });

  React.useEffect(() => {
    if (tabs.length === 0) return;

    const elements = tabs
      .map((tab) => document.getElementById(tab.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveId(entry.target.id);
            }
          }
        },
        { rootMargin: "-120px 0px -55% 0px", threshold: 0 }
      );

      for (const el of elements) {
        observer.observe(el);
      }
    }

    const onScroll = () => {
      if (window.scrollY < 40) {
        setActiveId(tabs[0].id);
        return;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveId(tabs[tabs.length - 1].id);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [tabs]);

  const measureIndicator = React.useCallback(
    (shouldAnimate: boolean) => {
      const track = trackRef.current;
      const activeEl = tabRefs.current.get(activeId);
      if (!track || !activeEl) return;

      const trackRect = track.getBoundingClientRect();
      const tabRect = activeEl.getBoundingClientRect();
      const x = tabRect.left - trackRect.left;
      const width = tabRect.width;

      setIndicator((prev) => ({
        x,
        width,
        ready: true,
        animate: prev.ready ? shouldAnimate : false,
      }));
    },
    [activeId]
  );

  React.useLayoutEffect(() => {
    measureIndicator(true);
  }, [measureIndicator]);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      measureIndicator(false);
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [measureIndicator]);

  // Keep active tab horizontally visible on mobile without hijacking vertical scroll
  React.useEffect(() => {
    const scroller = scrollerRef.current;
    const activeEl = tabRefs.current.get(activeId);
    if (!scroller || !activeEl) return;
    if (scroller.scrollWidth <= scroller.clientWidth) return;

    const scrollerRect = scroller.getBoundingClientRect();
    const activeRect = activeEl.getBoundingClientRect();
    const padding = 16;

    let delta = 0;
    if (activeRect.left < scrollerRect.left + padding) {
      delta = activeRect.left - (scrollerRect.left + padding);
    } else if (activeRect.right > scrollerRect.right - padding) {
      delta = activeRect.right - (scrollerRect.right - padding);
    }

    if (delta !== 0) {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      scroller.scrollTo({
        left: scroller.scrollLeft + delta,
        behavior: prefersReduced ? "auto" : "smooth",
      });
    }
  }, [activeId]);

  return (
    <nav
      aria-label={ariaLabel}
      className={cn(
        "sticky top-14 md:top-16 z-30 w-full border-y border-card-edge bg-background",
        className
      )}
    >
      <div
        ref={scrollerRef}
        className="mx-auto max-w-6xl overflow-x-auto no-scrollbar px-4 sm:px-6"
      >
        <div
          ref={trackRef}
          className="relative flex w-max min-w-full items-center gap-5 md:gap-8"
        >
          {tabs.map((tab) => {
            const isActive = activeId === tab.id;
            return (
              <a
                key={tab.id}
                ref={(node) => {
                  if (node) {
                    tabRefs.current.set(tab.id, node);
                  } else {
                    tabRefs.current.delete(tab.id);
                  }
                }}
                href={`#${tab.id}`}
                onClick={() => setActiveId(tab.id)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "py-3 md:py-3.5 border-b-2 text-sm whitespace-nowrap shrink-0 transition-colors",
                  isActive
                    ? indicator.ready
                      ? "border-transparent font-bold text-primary"
                      : "border-primary font-bold text-primary"
                    : "border-transparent font-medium text-muted-foreground hover:text-heading"
                )}
              >
                {tab.label}
              </a>
            );
          })}

          {/* Physical left: 0 pairs with getBoundingClientRect().left offset in RTL */}
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute bottom-0 h-0.5 rounded-full bg-primary motion-reduce:transition-none",
              indicator.animate &&
                "transition-[transform,width] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
            )}
            style={{
              left: 0,
              width: indicator.width,
              transform: `translate3d(${indicator.x}px, 0, 0)`,
              opacity: indicator.ready ? 1 : 0,
            }}
          />
        </div>
      </div>
    </nav>
  );
}
