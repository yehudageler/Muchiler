"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import * as m from "motion/react-m";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Bus,
  Compass,
  CreditCard,
  Globe2,
  History,
  type LucideIcon,
  MapPin,
  Mountain,
  RotateCcw,
  Search,
  Smartphone,
  Sparkles,
  Utensils,
  Wrench,
  X,
} from "lucide-react";
import { Bdi, EASE_OUT } from "@/components/motion/MotionPrimitives";
import { renderBidiText } from "@/components/ui/bdi";
import {
  getHighlightSegments,
  matchesSearchTab,
  prepareSearchItems,
  searchCatalog,
  type SearchTab,
} from "@/lib/search/engine";
import { cn } from "@/lib/utils";
import type { QuickSearchItem, QuickSearchKind } from "@/types/muchiler";

const RECENT_SEARCHES_KEY = "muchiler:recent-searches";
const MAX_RECENT_SEARCHES = 6;

const FILTER_TABS: Array<{ id: SearchTab; label: string }> = [
  { id: "all", label: "הכול" },
  { id: "guides", label: "מדריכים" },
  { id: "muchicard", label: "מוצ׳יקארד" },
  { id: "tools", label: "כלים" },
];

const POPULAR_SEARCHES: Array<{
  query: string;
  label: string;
  icon: LucideIcon;
}> = [
  { query: "פרו", label: "פרו", icon: Globe2 },
  { query: "מאצ׳ו פיצ׳ו", label: "מאצ׳ו פיצ׳ו", icon: Mountain },
  { query: "קוסקו", label: "קוסקו", icon: MapPin },
  { query: "MuchiBus", label: "MuchiBus", icon: Bus },
  { query: "eSIM", label: "eSIM", icon: Smartphone },
  { query: "כשר", label: "אוכל כשר", icon: Utensils },
  { query: "מוצ׳יקארד", label: "מוצ׳יקארד", icon: CreditCard },
];

const FALLBACK_SUGGESTIONS = ["פרו", "קוסקו", "ריו", "MuchiBus", "eSIM", "כשר"];

interface SearchOverlayProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
  items: QuickSearchItem[];
  isLoading: boolean;
  hasError: boolean;
  onRetry: () => void;
  onClose: (options?: { restoreFocus?: boolean }) => void;
  contextCountrySlug: string | null;
  contextCountryNameHe: string | null;
}

function getKindMeta(item: QuickSearchItem): {
  icon: LucideIcon;
  iconBoxClass: string;
  badgeText: string;
  badgeClass: string;
} {
  switch (item.kind) {
    case "country":
      return {
        icon: Globe2,
        iconBoxClass: "bg-primary-soft text-primary",
        badgeText: item.badge ?? "יעד",
        badgeClass: "bg-primary-soft text-primary-soft-foreground",
      };
    case "guide":
      return {
        icon: BookOpen,
        iconBoxClass: "bg-nature-soft text-nature",
        badgeText: "מדריך",
        badgeClass: "bg-nature-soft text-nature-soft-foreground",
      };
    case "benefit":
      return {
        icon: CreditCard,
        iconBoxClass: "bg-accent-soft text-accent-soft-foreground",
        badgeText: "מוצ׳יקארד",
        badgeClass: "bg-accent-soft text-accent-soft-foreground",
      };
    case "tool":
      return {
        icon: Wrench,
        iconBoxClass: "bg-muted text-foreground",
        badgeText: "כלי",
        badgeClass: "bg-muted text-foreground border border-border",
      };
    case "warning":
      return {
        icon: AlertTriangle,
        iconBoxClass: "bg-danger-soft text-danger",
        badgeText: item.badge ?? "אזהרה",
        badgeClass: "bg-danger-soft text-danger-foreground",
      };
  }
}

function isKindShortcutEligible(
  kind: QuickSearchKind,
  tab: SearchTab
): boolean {
  return matchesSearchTab(kind, tab);
}

function loadRecentSearches(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((entry): entry is string => typeof entry === "string")
      .slice(0, MAX_RECENT_SEARCHES);
  } catch {
    return [];
  }
}

function persistRecentSearch(term: string): string[] {
  const cleaned = term.trim();
  if (cleaned.length < 2) return loadRecentSearches();
  const existing = loadRecentSearches();
  const next = [
    cleaned,
    ...existing.filter((item) => item.toLowerCase() !== cleaned.toLowerCase()),
  ].slice(0, MAX_RECENT_SEARCHES);
  try {
    window.localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
  return next;
}

export function SearchOverlay({
  inputRef,
  items,
  isLoading,
  hasError,
  onRetry,
  onClose,
  contextCountrySlug,
  contextCountryNameHe,
}: SearchOverlayProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [query, setQuery] = React.useState("");
  const [activeTab, setActiveTab] = React.useState<SearchTab>("all");
  const [onlyCurrentCountry, setOnlyCurrentCountry] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(-1);
  const [recentSearches, setRecentSearches] = React.useState<string[]>(() =>
    loadRecentSearches()
  );
  const [mobileViewport, setMobileViewport] = React.useState<{
    height: number;
    offsetTop: number;
  } | null>(null);

  const dialogRef = React.useRef<HTMLDivElement>(null);
  const itemRefs = React.useRef<Array<HTMLAnchorElement | null>>([]);

  // Lock background scroll while overlay is mounted
  React.useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Track visualViewport on mobile so results scroll cleanly above the iOS keyboard
  React.useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;

    const updateViewport = () => {
      if (window.innerWidth >= 768) {
        setMobileViewport(null);
        return;
      }
      setMobileViewport({
        height: Math.round(vv.height),
        offsetTop: Math.max(0, Math.round(vv.offsetTop)),
      });
    };

    const rafId = requestAnimationFrame(updateViewport);
    vv.addEventListener("resize", updateViewport);
    vv.addEventListener("scroll", updateViewport);
    window.addEventListener("resize", updateViewport);
    return () => {
      cancelAnimationFrame(rafId);
      vv.removeEventListener("resize", updateViewport);
      vv.removeEventListener("scroll", updateViewport);
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  // Escape & Focus Trap inside overlay
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose({ restoreFocus: true });
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const preparedItems = React.useMemo(
    () => prepareSearchItems(items),
    [items]
  );

  const hasQuery = query.trim().length > 0;

  const searchResult = React.useMemo(() => {
    if (!hasQuery) {
      return {
        items: [],
        countsByTab: { all: 0, guides: 0, muchicard: 0, tools: 0 },
        detectedCorrection: null,
      };
    }

    return searchCatalog(preparedItems, {
      query,
      tab: activeTab,
      contextCountrySlug,
      onlyCurrentCountry,
      limit: 24,
    });
  }, [
    preparedItems,
    hasQuery,
    query,
    activeTab,
    contextCountrySlug,
    onlyCurrentCountry,
  ]);

  // Initial shortcuts when query is empty (respecting tab & country context)
  const shortcutItems = React.useMemo(() => {
    if (hasQuery) return [];
    const scoped =
      onlyCurrentCountry && contextCountrySlug
        ? items.filter((i) => i.countrySlug === contextCountrySlug)
        : items;

    const filtered = scoped.filter((item) =>
      isKindShortcutEligible(item.kind, activeTab)
    );

    if (activeTab === "all") {
      const countries = filtered
        .filter((i) => i.kind === "country")
        .slice(0, 4);
      const tools = filtered.filter((i) => i.kind === "tool").slice(0, 4);
      const guides = contextCountrySlug
        ? filtered
            .filter(
              (i) =>
                i.kind === "guide" && i.countrySlug === contextCountrySlug
            )
            .slice(0, 3)
        : [];
      return [...guides, ...countries, ...tools];
    }

    if (activeTab === "muchicard") {
      // Diverse countries in default MuchiCard shortcut list
      const seen = new Set<string>();
      const diverse: QuickSearchItem[] = [];
      for (const item of filtered) {
        if (item.kind !== "benefit") continue;
        const key = item.countrySlug ?? item.id;
        if (contextCountrySlug && item.countrySlug === contextCountrySlug) {
          diverse.unshift(item);
        } else if (!seen.has(key)) {
          seen.add(key);
          diverse.push(item);
        }
        if (diverse.length >= 6) break;
      }
      return diverse.slice(0, 6);
    }

    return filtered.slice(0, 6);
  }, [hasQuery, items, activeTab, onlyCurrentCountry, contextCountrySlug]);

  const displayedResults = hasQuery ? searchResult.items : shortcutItems;

  const resolvedActiveIndex =
    activeIndex >= 0 && activeIndex < displayedResults.length
      ? activeIndex
      : -1;

  const isListboxVisible = displayedResults.length > 0;
  const activeDescendantId =
    isListboxVisible && resolvedActiveIndex >= 0
      ? getSearchOptionId(resolvedActiveIndex)
      : undefined;

  React.useEffect(() => {
    if (resolvedActiveIndex >= 0) {
      itemRefs.current[resolvedActiveIndex]?.scrollIntoView({
        block: "nearest",
      });
    }
  }, [resolvedActiveIndex]);

  const handleSelectItem = React.useCallback(
    (item: QuickSearchItem, event?: React.MouseEvent<HTMLAnchorElement>) => {
      if (query.trim().length >= 2) {
        setRecentSearches(persistRecentSearch(query));
      }

      const hashIdx = item.href.indexOf("#");
      const targetPath =
        hashIdx !== -1 ? item.href.slice(0, hashIdx) || pathname : item.href;
      const targetHash = hashIdx !== -1 ? item.href.slice(hashIdx + 1) : "";

      // Same-page anchor navigation: close overlay, unlock scroll, and scroll smoothly to section
      if (targetHash && targetPath === pathname) {
        event?.preventDefault();
        document.body.style.overflow = "";
        onClose({ restoreFocus: false });

        const nextUrl = `${targetPath}#${targetHash}`;
        window.history.pushState(null, "", nextUrl);
        window.dispatchEvent(new HashChangeEvent("hashchange"));

        requestAnimationFrame(() => {
          const el = document.getElementById(targetHash);
          if (el) {
            const reduced = window.matchMedia(
              "(prefers-reduced-motion: reduce)"
            ).matches;
            el.scrollIntoView({
              behavior: reduced ? "auto" : "smooth",
              block: "start",
            });
          }
        });
        return;
      }

      onClose({ restoreFocus: false });
      if (!event) {
        router.push(item.href);
      }
    },
    [query, pathname, onClose, router]
  );

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      if (displayedResults.length === 0) return;
      e.preventDefault();
      setActiveIndex((prev) =>
        prev < displayedResults.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      if (displayedResults.length === 0) return;
      e.preventDefault();
      setActiveIndex((prev) =>
        prev > 0 ? prev - 1 : displayedResults.length - 1
      );
    } else if (e.key === "Enter") {
      if (displayedResults.length === 0) return;
      e.preventDefault();
      const targetIdx = resolvedActiveIndex >= 0 ? resolvedActiveIndex : 0;
      const target = displayedResults[targetIdx];
      if (target) {
        handleSelectItem(target);
      }
    }
  };

  const handleResultKeyDown = (
    idx: number,
    e: React.KeyboardEvent<HTMLAnchorElement>
  ) => {
    if (displayedResults.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIdx = idx < displayedResults.length - 1 ? idx + 1 : 0;
      setActiveIndex(nextIdx);
      itemRefs.current[nextIdx]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const nextIdx = idx > 0 ? idx - 1 : displayedResults.length - 1;
      setActiveIndex(nextIdx);
      itemRefs.current[nextIdx]?.focus();
    }
  };

  const applyQuickQuery = (term: string) => {
    setQuery(term);
    setActiveIndex(-1);
    inputRef.current?.focus();
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      window.localStorage.removeItem(RECENT_SEARCHES_KEY);
    } catch {
      // Ignore storage error
    }
    inputRef.current?.focus();
  };

  const handleResultsTouchMove = () => {
    if (document.activeElement === inputRef.current) {
      inputRef.current?.blur();
    }
  };

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: EASE_OUT }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose({ restoreFocus: true });
        }
      }}
      style={
        mobileViewport
          ? {
              height: `${mobileViewport.height}px`,
              top: `${mobileViewport.offsetTop}px`,
              bottom: "auto",
            }
          : undefined
      }
      className="fixed inset-0 z-50 flex h-dvh flex-col md:h-auto md:items-center md:justify-start md:pt-16 md:px-4 md:bg-heading/45 md:backdrop-blur-[2px]"
    >
      <m.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="חיפוש באתר מוצ׳ילר"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22, ease: EASE_OUT }}
        className="flex h-full w-full flex-col bg-muted md:h-auto md:max-h-[78dvh] md:max-w-2xl md:rounded-2xl md:border md:border-card-edge md:shadow-2xl md:overflow-hidden"
      >
        {/* Top Sticky Search Area — Clean White Canvas */}
        <div className="shrink-0 border-b border-border bg-background shadow-sm">
          <div className="mx-auto w-full max-w-3xl px-4 pt-3 pb-2.5 sm:px-6">
          {/* Single-Row Input + Inline Close Button (saves height on mobile 100dvh) */}
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute start-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-primary"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="search"
                inputMode="search"
                enterKeyHint="search"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(-1);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="מדינה, טרק, כלי או הטבה..."
                aria-label="שורת חיפוש"
                role="combobox"
                aria-autocomplete="list"
                aria-expanded={isListboxVisible}
                aria-controls={SEARCH_LISTBOX_ID}
                aria-activedescendant={activeDescendantId}
                className="h-14 w-full rounded-xl border border-primary bg-background ps-11 pe-12 sm:pe-11 text-base font-medium text-foreground shadow-xs ring-2 ring-primary/15 placeholder:text-muted-foreground focus:outline-none focus:ring-primary/25"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveIndex(-1);
                    inputRef.current?.focus();
                  }}
                  aria-label="נקה חיפוש"
                  className="absolute end-1 top-1/2 inline-flex h-11 w-11 sm:h-10 sm:w-10 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => onClose({ restoreFocus: true })}
              aria-label="סגור חיפוש"
              className="inline-flex h-14 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-border bg-muted/60 px-3.5 sm:px-4 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">סגור</span>
            </button>
          </div>

          {/* Filter Tabs + Contextual Country Filter */}
          <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const count = hasQuery ? searchResult.countsByTab[tab.id] : null;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setActiveIndex(-1);
                  }}
                  aria-pressed={isActive}
                  className={cn(
                    "inline-flex min-h-11 sm:min-h-9 shrink-0 items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors duration-150 cursor-pointer sm:gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span>{tab.label}</span>
                  {count !== null && (
                    <Bdi
                      className={cn(
                        "text-sm font-medium",
                        isActive
                          ? "text-primary-foreground/85"
                          : "text-muted-foreground"
                      )}
                    >
                      ({count})
                    </Bdi>
                  )}
                </button>
              );
            })}

            {contextCountrySlug && contextCountryNameHe && (
              <button
                type="button"
                onClick={() => {
                  setOnlyCurrentCountry((prev) => !prev);
                  setActiveIndex(-1);
                }}
                aria-pressed={onlyCurrentCountry}
                className={cn(
                  "ms-auto inline-flex min-h-11 sm:min-h-9 shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-bold transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  onlyCurrentCountry
                    ? "border-primary bg-primary-soft text-primary-soft-foreground"
                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                )}
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>רק ב{contextCountryNameHe}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results & Discovery Canvas */}
      <div
        onTouchMove={handleResultsTouchMove}
        className="flex-1 overflow-y-auto bg-muted overscroll-contain"
      >
        <div className="mx-auto w-full max-w-3xl space-y-5 sm:space-y-6 px-4 py-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-6">
          {/* Loading / Error states for first-time index fetch */}
          {isLoading && items.length === 0 ? (
            <div className="space-y-2.5" aria-live="polite" aria-busy="true">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="h-16 w-full animate-pulse rounded-xl border border-border bg-card"
                />
              ))}
            </div>
          ) : hasError && items.length === 0 ? (
            <div className="rounded-xl border border-border bg-card p-6 text-center space-y-3">
              <p className="text-sm font-bold text-foreground">
                לא הצלחנו לטעון את אינדקס החיפוש כרגע
              </p>
              <p className="text-sm text-muted-foreground">
                בדקו את החיבור לרשת ונסו שוב.
              </p>
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex min-h-11 sm:min-h-10 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-primary-hover transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>נסו שוב</span>
              </button>
            </div>
          ) : !hasQuery ? (
            <>
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <section aria-label="חיפושים אחרונים" className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-sm font-bold text-muted-foreground">
                      <History className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>חיפושים אחרונים</span>
                    </div>
                    <button
                      type="button"
                      onClick={clearRecentSearches}
                      className="inline-flex min-h-11 sm:min-h-8 items-center px-1 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                    >
                      נקה
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => applyQuickQuery(term)}
                        className="inline-flex min-h-11 sm:min-h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground hover:border-primary/50 hover:text-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <History
                          className="h-3.5 w-3.5 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <span>{term}</span>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Popular Searches */}
              <section aria-label="חיפושים פופולריים" className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-sm font-bold text-muted-foreground">
                  <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>חיפושים פופולריים</span>
                </div>
                <div className="flex flex-nowrap gap-2 overflow-x-auto no-scrollbar scroll-fade-end pb-0.5 sm:flex-wrap sm:overflow-visible sm:[mask-image:none] sm:[-webkit-mask-image:none] sm:pb-0">
                  {POPULAR_SEARCHES.map((chip) => {
                    const Icon = chip.icon;
                    return (
                      <button
                        key={chip.query}
                        type="button"
                        onClick={() => applyQuickQuery(chip.query)}
                        className="inline-flex min-h-11 sm:min-h-9 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <Icon
                          className="h-3.5 w-3.5 text-primary"
                          aria-hidden="true"
                        />
                        <span>{chip.label}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Quick Shortcuts */}
              {shortcutItems.length > 0 && (
                <section aria-label="קיצורי דרך מומלצים" className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-sm font-bold text-muted-foreground">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {onlyCurrentCountry && contextCountryNameHe
                        ? `קיצורי דרך ב${contextCountryNameHe}`
                        : "קיצורי דרך ליעדים וכלים מובילים"}
                    </span>
                  </div>
                  <div
                    id={SEARCH_LISTBOX_ID}
                    role="listbox"
                    aria-label="קיצורי דרך מומלצים"
                    className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                  >
                    {shortcutItems.map((item, idx) => (
                      <SearchResultRow
                        key={item.id}
                        id={getSearchOptionId(idx)}
                        item={item}
                        query=""
                        isSelected={resolvedActiveIndex === idx}
                        linkRef={(el) => {
                          itemRefs.current[idx] = el;
                        }}
                        onHover={() => setActiveIndex(idx)}
                        onFocus={() => setActiveIndex(idx)}
                        onKeyDown={(e) => handleResultKeyDown(idx, e)}
                        onSelect={(e) => handleSelectItem(item, e)}
                      />
                    ))}
                  </div>
                </section>
              )}
            </>
          ) : searchResult.items.length === 0 ? (
            /* Empty / No Results State */
            <div className="rounded-xl border border-border bg-card p-6 text-center space-y-4">
              <div className="space-y-1">
                <p className="text-base font-bold text-foreground">
                  לא נמצאו תוצאות עבור &quot;{query.trim()}&quot;
                </p>
                <p className="text-sm text-muted-foreground">
                  נסו להקליד מילה אחרת, להחליף לשונית למעלה, או לבחור באחת ההצעות הבאות:
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                {FALLBACK_SUGGESTIONS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => applyQuickQuery(term)}
                    className="inline-flex min-h-11 sm:min-h-9 items-center rounded-lg border border-border bg-muted/60 px-3 py-1.5 text-sm font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 pt-2 border-t border-border">
                <Link
                  href="/countries"
                  onClick={() => onClose({ restoreFocus: false })}
                  className="inline-flex min-h-11 sm:min-h-10 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-primary-hover transition-colors"
                >
                  <Globe2 className="h-4 w-4" aria-hidden="true" />
                  <span>
                    לכל <Bdi>27</Bdi> היעדים
                  </span>
                </Link>
                <Link
                  href="/muchicard"
                  onClick={() => onClose({ restoreFocus: false })}
                  className="inline-flex min-h-11 sm:min-h-10 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-4 py-2 text-sm font-bold text-foreground hover:border-primary/50 hover:text-primary transition-colors"
                >
                  <CreditCard className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>לאינדקס מוצ׳יקארד</span>
                </Link>
              </div>
            </div>
          ) : (
            /* Active Search Results */
            <div className="space-y-2.5">
              {searchResult.detectedCorrection && (
                <div className="flex items-center gap-2 rounded-lg border border-primary/20 bg-primary-soft px-3 py-2 text-sm font-semibold text-primary-soft-foreground">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    מציג תוצאות עבור &quot;{searchResult.detectedCorrection}&quot;
                  </span>
                </div>
              )}

              <div
                id={SEARCH_LISTBOX_ID}
                role="listbox"
                aria-label="תוצאות חיפוש"
                className="space-y-2"
              >
                {searchResult.items.map((item, idx) => (
                  <SearchResultRow
                    key={item.id}
                    id={getSearchOptionId(idx)}
                    item={item}
                    query={searchResult.detectedCorrection ?? query}
                    isSelected={resolvedActiveIndex === idx}
                    linkRef={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    onHover={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onKeyDown={(e) => handleResultKeyDown(idx, e)}
                    onSelect={(e) => handleSelectItem(item, e)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      </m.div>
    </m.div>
  );
}

const SEARCH_LISTBOX_ID = "search-results-listbox";

function getSearchOptionId(idx: number) {
  return `search-result-option-${idx}`;
}

interface SearchResultRowProps {
  id: string;
  item: QuickSearchItem;
  query: string;
  isSelected: boolean;
  linkRef: (el: HTMLAnchorElement | null) => void;
  onHover: () => void;
  onFocus: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLAnchorElement>) => void;
  onSelect: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

function SearchResultRow({
  id,
  item,
  query,
  isSelected,
  linkRef,
  onHover,
  onFocus,
  onKeyDown,
  onSelect,
}: SearchResultRowProps) {
  const meta = getKindMeta(item);
  const Icon = meta.icon;
  const titleSegments = React.useMemo(
    () => getHighlightSegments(item.title, query),
    [item.title, query]
  );
  const showSideBadge =
    Boolean(meta.badgeText) &&
    !item.subtitle.includes(meta.badgeText) &&
    !item.title.includes(meta.badgeText);

  return (
    <Link
      ref={linkRef}
      id={id}
      href={item.href}
      role="option"
      aria-selected={isSelected}
      onClick={onSelect}
      onMouseEnter={onHover}
      onFocus={onFocus}
      onKeyDown={onKeyDown}
      className={cn(
        "group flex items-start justify-between gap-3 rounded-xl border bg-card px-3.5 py-3 shadow-2xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        isSelected
          ? "border-primary bg-primary-soft/45 ring-2 ring-primary/30"
          : "border-border hover:border-primary/50"
      )}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <div
          className={cn(
            "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
            meta.iconBoxClass
          )}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1 text-start space-y-0.5">
          <div className="line-clamp-2 text-sm font-bold leading-snug text-foreground">
            {titleSegments.map((seg, i) =>
              seg.highlighted ? (
                <mark
                  key={i}
                  className="rounded bg-primary-soft px-0.5 text-primary-soft-foreground"
                >
                  {seg.text}
                </mark>
              ) : (
                <React.Fragment key={i}>{seg.text}</React.Fragment>
              )
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm text-muted-foreground">
            <span className="truncate max-w-full">{renderBidiText(item.subtitle)}</span>
            {item.kind === "benefit" && item.whatsappLang === "he" && (
              <span className="shrink-0 font-semibold text-nature">
                · מענה בעברית
              </span>
            )}
          </div>
          {item.kind === "benefit" && item.badge && (
            <div className="truncate text-sm font-semibold text-accent-soft-foreground">
              {renderBidiText(item.badge)}
            </div>
          )}
        </div>
      </div>

      <div className="mt-0.5 flex shrink-0 items-center gap-2">
        {showSideBadge && (
          <span
            className={cn(
              "inline-block shrink-0 whitespace-nowrap rounded-md px-2 py-0.5 text-sm font-semibold",
              meta.badgeClass
            )}
          >
            {renderBidiText(meta.badgeText)}
          </span>
        )}
        <ArrowRight
          className="hidden sm:block h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors rtl:rotate-180"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
