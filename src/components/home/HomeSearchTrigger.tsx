"use client";

import { Search } from "lucide-react";
import { useSearch } from "@/components/search/SearchProvider";

export function HomeSearchTrigger() {
  const { openSearch, prefetchSearchIndex } = useSearch();

  return (
    <button
      id="hero-search-trigger"
      type="button"
      onClick={openSearch}
      onMouseEnter={prefetchSearchIndex}
      onPointerDown={prefetchSearchIndex}
      aria-label="חיפוש יעד, מדריך, כלי או הטבת מוצ׳יקארד"
      className="group relative mx-auto flex h-14 w-full max-w-2xl items-center justify-between gap-3 rounded-xl border border-white/80 bg-white ps-4 pe-2 text-start shadow-xl ring-1 ring-black/10 transition-[translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-[60px] sm:ps-5 sm:pe-2.5"
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Search
          className="h-5 w-5 shrink-0 text-primary"
          aria-hidden="true"
        />
        <span className="min-w-0 truncate text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground sm:text-base">
          <span className="sm:hidden">חיפוש יעד, טרק או הטבה...</span>
          <span className="hidden sm:inline">
            לאן טסים? פרו, מאצ׳ו פיצ׳ו, אוטובוס או כשר...
          </span>
        </span>
      </div>
      <span className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground transition-colors group-hover:bg-primary-hover sm:h-11 sm:px-5">
        חיפוש
      </span>
    </button>
  );
}
