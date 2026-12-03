"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import {
  ArrowRight,
  Compass,
  CreditCard,
  Globe2,
  Search,
  Wrench,
  X,
} from "lucide-react";
import { EASE_OUT } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";
import type { QuickSearchItem } from "@/types/muchiler";

interface HomeSearchTriggerProps {
  searchItems: QuickSearchItem[];
}

export function HomeSearchTrigger({ searchItems }: HomeSearchTriggerProps) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [focused, setFocused] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(-1);
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const itemRefs = React.useRef<Array<HTMLAnchorElement | null>>([]);

  const q = query.trim().toLowerCase();

  React.useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setDismissed(true);
        setFocused(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDismissed(true);
        setFocused(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const countryHits = React.useMemo(() => {
    const pool = searchItems.filter((item) => item.kind === "country");
    if (!q) return pool.slice(0, 4);
    return pool
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
      )
      .slice(0, 4);
  }, [searchItems, q]);

  const guideAndToolHits = React.useMemo(() => {
    if (!q) {
      return searchItems
        .filter((item) => item.kind === "tool")
        .slice(0, 2);
    }
    return searchItems
      .filter(
        (item) =>
          (item.kind === "guide" || item.kind === "tool") &&
          (item.title.toLowerCase().includes(q) ||
            item.subtitle.toLowerCase().includes(q) ||
            item.keywords.toLowerCase().includes(q))
      )
      .slice(0, 4);
  }, [searchItems, q]);

  const benefitHits = React.useMemo(() => {
    const pool = searchItems.filter((item) => item.kind === "benefit");
    if (!q) {
      const seenCountries = new Set<string>();
      const diverse: QuickSearchItem[] = [];
      for (const item of pool) {
        const key = item.subtitle.split("•")[0]?.trim() ?? item.id;
        if (!seenCountries.has(key)) {
          seenCountries.add(key);
          diverse.push(item);
        }
        if (diverse.length >= 2) break;
      }
      return diverse;
    }
    return pool
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
      )
      .slice(0, 4);
  }, [searchItems, q]);

  const flatResults = React.useMemo(
    () => [...countryHits, ...guideAndToolHits, ...benefitHits],
    [countryHits, guideAndToolHits, benefitHits]
  );

  const resolvedActiveIndex =
    activeIndex >= 0 && activeIndex < flatResults.length ? activeIndex : -1;

  React.useEffect(() => {
    if (resolvedActiveIndex >= 0) {
      itemRefs.current[resolvedActiveIndex]?.scrollIntoView({
        block: "nearest",
      });
    }
  }, [resolvedActiveIndex]);

  const showDropdown = (q.length > 0 || focused) && !dismissed;

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setDismissed(true);
      return;
    }

    if (!showDropdown || flatResults.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev < flatResults.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev > 0 ? prev - 1 : flatResults.length - 1
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      const targetIndex = resolvedActiveIndex >= 0 ? resolvedActiveIndex : 0;
      const target = flatResults[targetIndex];
      if (target) {
        setDismissed(true);
        router.push(target.href);
      }
    }
  };

  const handleClear = () => {
    setQuery("");
    setActiveIndex(-1);
    setDismissed(false);
    inputRef.current?.focus();
  };

  const guideOffset = countryHits.length;
  const benefitOffset = countryHits.length + guideAndToolHits.length;

  return (
    <div ref={wrapperRef} className="relative w-full max-w-2xl mx-auto">
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute start-3.5 h-4 w-4 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-controls="home-search-listbox"
          aria-expanded={showDropdown}
          aria-autocomplete="list"
          value={query}
          onFocus={() => {
            setFocused(true);
            setDismissed(false);
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(-1);
            setDismissed(false);
          }}
          onKeyDown={handleInputKeyDown}
          placeholder="חפש מדינה, טרק, כלי או הטבת מוצ׳יקארד..."
          aria-label="חיפוש יעד, נושא, כלי או הטבה"
          className="h-12 w-full rounded-xl border border-border bg-white ps-10 pe-12 text-sm font-medium text-foreground shadow-md placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        {query.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="נקה חיפוש"
            className="absolute end-1.5 inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {showDropdown && (
          <m.div
            id="home-search-listbox"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14, ease: EASE_OUT }}
            role="listbox"
            className="absolute inset-x-0 top-full z-30 mt-2 max-h-[68vh] overflow-y-auto rounded-xl border border-border bg-card p-3 text-start text-card-foreground shadow-xl space-y-3"
          >
            {flatResults.length === 0 ? (
              <p className="px-2 py-2 text-xs text-muted-foreground">
                לא נמצאו תוצאות עבור &quot;{query}&quot; — נסה לחפש &quot;פרו&quot;,
                &quot;בוליביה&quot;, &quot;ויזה&quot;, &quot;מאצ׳ו פיצ׳ו&quot; או
                &quot;MuchiBus&quot;.
              </p>
            ) : (
              <>
                {!q && (
                  <div className="px-1 text-xs font-bold text-primary">
                    חיפושים פופולריים
                  </div>
                )}
                {countryHits.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 px-1 text-xs font-bold text-muted-foreground">
                      <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>יעדים ומדריכים</span>
                    </div>
                    <div className="space-y-1">
                      {countryHits.map((item, idx) => {
                        const isSelected = resolvedActiveIndex === idx;
                        return (
                          <Link
                            key={item.id}
                            ref={(el) => {
                              itemRefs.current[idx] = el;
                            }}
                            href={item.href}
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => setDismissed(true)}
                            onMouseEnter={() => setActiveIndex(idx)}
                            className={cn(
                              "flex items-center justify-between gap-2 rounded-lg px-3 py-2 transition-colors",
                              isSelected
                                ? "bg-primary-soft/70 ring-1 ring-primary/30"
                                : "bg-muted/60 hover:bg-muted"
                            )}
                          >
                            <div className="min-w-0">
                              <div className="truncate text-xs font-bold text-foreground">
                                {item.title}
                              </div>
                              <div className="truncate text-xs text-muted-foreground">
                                {item.subtitle}
                              </div>
                            </div>
                            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-primary">
                              {item.badge && <span>{item.badge}</span>}
                              <ArrowRight
                                className="h-3.5 w-3.5 rtl:rotate-180"
                                aria-hidden="true"
                              />
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                {guideAndToolHits.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 px-1 text-xs font-bold text-muted-foreground">
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>פרקי מדריך וכלים למטייל</span>
                    </div>
                    <div className="space-y-1">
                      {guideAndToolHits.map((item, idx) => {
                        const globalIdx = guideOffset + idx;
                        const isSelected = resolvedActiveIndex === globalIdx;
                        return (
                          <Link
                            key={item.id}
                            ref={(el) => {
                              itemRefs.current[globalIdx] = el;
                            }}
                            href={item.href}
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => setDismissed(true)}
                            onMouseEnter={() => setActiveIndex(globalIdx)}
                            className={cn(
                              "flex items-center justify-between gap-2 rounded-lg border px-3 py-2 transition-colors",
                              isSelected
                                ? "border-primary bg-primary-soft/50 ring-1 ring-primary/25"
                                : "border-border hover:bg-muted/60"
                            )}
                          >
                            <div className="min-w-0">
                              <div className="truncate text-xs font-bold text-foreground">
                                {item.title}
                              </div>
                              <div className="truncate text-xs text-muted-foreground">
                                {item.subtitle}
                              </div>
                            </div>
                            {item.kind === "tool" ? (
                              <Wrench
                                className="h-3.5 w-3.5 shrink-0 text-primary"
                                aria-hidden="true"
                              />
                            ) : (
                              <ArrowRight
                                className="h-3.5 w-3.5 shrink-0 text-muted-foreground rtl:rotate-180"
                                aria-hidden="true"
                              />
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                {benefitHits.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 px-1 text-xs font-bold text-muted-foreground">
                      <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>הטבות מוצ׳יקארד</span>
                    </div>
                    <div className="space-y-1">
                      {benefitHits.map((item, idx) => {
                        const globalIdx = benefitOffset + idx;
                        const isSelected = resolvedActiveIndex === globalIdx;
                        return (
                          <Link
                            key={item.id}
                            ref={(el) => {
                              itemRefs.current[globalIdx] = el;
                            }}
                            href={item.href}
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => setDismissed(true)}
                            onMouseEnter={() => setActiveIndex(globalIdx)}
                            className={cn(
                              "flex items-center justify-between gap-2 rounded-lg border px-3 py-2 transition-colors",
                              isSelected
                                ? "border-primary bg-primary-soft/50 ring-1 ring-primary/25"
                                : "border-border hover:bg-muted/60"
                            )}
                          >
                            <div className="min-w-0">
                              <div className="truncate text-xs font-bold text-foreground">
                                {item.title}
                              </div>
                              <div className="truncate text-xs text-muted-foreground">
                                {item.subtitle}
                              </div>
                            </div>
                            {item.badge && (
                              <span className="shrink-0 rounded-md bg-accent-soft px-2 py-0.5 text-xs font-bold text-accent-soft-foreground">
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
