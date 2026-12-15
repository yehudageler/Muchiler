"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "motion/react";
import type { QuickSearchItem } from "@/types/muchiler";
import { SearchOverlay } from "@/components/search/SearchOverlay";

interface SearchContextValue {
  isOpen: boolean;
  openSearch: () => void;
  closeSearch: (options?: { restoreFocus?: boolean }) => void;
  prefetchSearchIndex: () => void;
}

const SearchContext = React.createContext<SearchContextValue | null>(null);

const FALLBACK_COUNTRY_NAMES: Record<string, string> = {
  peru: "פרו",
  brazil: "ברזיל",
  argentina: "ארגנטינה",
  colombia: "קולומביה",
  mexico: "מקסיקו",
  nicaragua: "ניקרגואה",
  bolivia: "בוליביה",
  chile: "צ׳ילה",
  ecuador: "אקוודור",
  costa_rica: "קוסטה ריקה",
  "costa-rica": "קוסטה ריקה",
  guatemala: "גואטמלה",
  panama: "פנמה",
  uruguay: "אורוגוואי",
  paraguay: "פרגוואי",
};

let cachedSearchItems: QuickSearchItem[] | null = null;
let inFlightFetch: Promise<QuickSearchItem[]> | null = null;

async function fetchSearchIndex(): Promise<QuickSearchItem[]> {
  if (cachedSearchItems) {
    return cachedSearchItems;
  }
  if (inFlightFetch) {
    return inFlightFetch;
  }

  inFlightFetch = fetch("/api/search", { method: "GET" })
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`Search index fetch failed (${res.status})`);
      }
      const data = (await res.json()) as { items?: QuickSearchItem[] };
      const items = Array.isArray(data.items) ? data.items : [];
      cachedSearchItems = items;
      return items;
    })
    .finally(() => {
      inFlightFetch = null;
    });

  return inFlightFetch;
}

function extractCountrySlugFromPath(pathname: string): string | null {
  const segments = pathname.split("/").filter(Boolean);
  if (
    segments.length >= 2 &&
    (segments[0] === "countries" || segments[0] === "muchicard")
  ) {
    const candidate = segments[1].toLowerCase();
    if (candidate && candidate !== "all") {
      return candidate;
    }
  }
  return null;
}

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);
  const [prevPathname, setPrevPathname] = React.useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (isOpen) {
      setIsOpen(false);
    }
  }

  React.useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
    }
  }, [isOpen]);
  const [items, setItems] = React.useState<QuickSearchItem[]>(
    () => cachedSearchItems ?? []
  );
  const [isLoading, setIsLoading] = React.useState(false);
  const [hasError, setHasError] = React.useState(false);

  const inputRef = React.useRef<HTMLInputElement>(null);
  const lastFocusedRef = React.useRef<HTMLElement | null>(null);

  const loadIndex = React.useCallback(async () => {
    if (cachedSearchItems) {
      setItems(cachedSearchItems);
      setHasError(false);
      return;
    }

    setIsLoading(true);
    setHasError(false);
    try {
      const loaded = await fetchSearchIndex();
      setItems(loaded);
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const prefetchSearchIndex = React.useCallback(() => {
    if (cachedSearchItems || inFlightFetch) return;
    void fetchSearchIndex()
      .then((loaded) => {
        setItems(loaded);
      })
      .catch(() => {
        // Silent background prefetch failure; retried on actual open
      });
  }, []);

  const openSearch = React.useCallback(() => {
    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    void loadIndex();

    // Synchronous mount + focus inside the user gesture so iOS Safari opens the keyboard immediately
    flushSync(() => {
      setIsOpen(true);
    });
    inputRef.current?.focus();
  }, [loadIndex]);

  const closeSearch = React.useCallback(
    (options?: { restoreFocus?: boolean }) => {
      document.body.style.overflow = "";
      setIsOpen(false);
      if (options?.restoreFocus !== false) {
        const target = lastFocusedRef.current;
        if (target && target.isConnected) {
          requestAnimationFrame(() => target.focus());
        }
      }
    },
    []
  );

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) {
          closeSearch();
        } else {
          openSearch();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, openSearch, closeSearch]);

  const contextCountrySlug = React.useMemo(
    () => extractCountrySlugFromPath(pathname),
    [pathname]
  );

  const contextCountryNameHe = React.useMemo(() => {
    if (!contextCountrySlug) return null;
    const match = items.find(
      (item) => item.countrySlug === contextCountrySlug && item.countryNameHe
    );
    return (
      match?.countryNameHe ??
      FALLBACK_COUNTRY_NAMES[contextCountrySlug] ??
      null
    );
  }, [items, contextCountrySlug]);

  const value = React.useMemo<SearchContextValue>(
    () => ({
      isOpen,
      openSearch,
      closeSearch,
      prefetchSearchIndex,
    }),
    [isOpen, openSearch, closeSearch, prefetchSearchIndex]
  );

  return (
    <SearchContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <SearchOverlay
            inputRef={inputRef}
            items={items}
            isLoading={isLoading}
            hasError={hasError}
            onRetry={loadIndex}
            onClose={closeSearch}
            contextCountrySlug={contextCountrySlug}
            contextCountryNameHe={contextCountryNameHe}
          />
        )}
      </AnimatePresence>
    </SearchContext.Provider>
  );
}

export function useSearch(): SearchContextValue {
  const ctx = React.useContext(SearchContext);
  if (!ctx) {
    throw new Error("useSearch must be used within a SearchProvider");
  }
  return ctx;
}
