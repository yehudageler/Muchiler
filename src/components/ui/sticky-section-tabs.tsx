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

  return (
    <nav
      aria-label={ariaLabel}
      className={cn(
        "sticky top-14 md:top-16 z-30 w-full border-y border-card-edge bg-background",
        className
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-5 overflow-x-auto no-scrollbar px-4 sm:px-6 md:gap-8">
        {tabs.map((tab) => {
          const isActive = activeId === tab.id;
          return (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              onClick={() => setActiveId(tab.id)}
              aria-current={isActive ? "location" : undefined}
              className={`py-3 md:py-3.5 border-b-2 text-sm whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? "border-primary font-bold text-primary"
                  : "border-transparent font-medium text-muted-foreground hover:text-heading"
              }`}
            >
              {tab.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
