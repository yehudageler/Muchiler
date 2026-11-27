"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Compass,
  CreditCard,
  Globe2,
  Search,
  Wrench,
  X,
} from "lucide-react";
import { NativeDialog } from "@/components/ui/native-dialog";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { QuickSearchItem } from "@/types/muchiler";

interface QuickSearchModalProps {
  open: boolean;
  onClose: () => void;
  items: QuickSearchItem[];
}

export function QuickSearchModal({
  open,
  onClose,
  items,
}: QuickSearchModalProps) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(-1);
  const itemRefs = React.useRef<Array<HTMLAnchorElement | null>>([]);

  const handleClose = React.useCallback(() => {
    setQuery("");
    setActiveIndex(-1);
    onClose();
  }, [onClose]);

  const q = query.trim().toLowerCase();

  const countryItems = React.useMemo(() => {
    const pool = items.filter((i) => i.kind === "country");
    if (!q) return pool.slice(0, 6);
    return pool
      .filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.keywords.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [items, q]);

  const guideAndToolItems = React.useMemo(() => {
    if (!q) return [];
    return items
      .filter(
        (i) =>
          (i.kind === "guide" || i.kind === "tool") &&
          (i.title.toLowerCase().includes(q) ||
            i.subtitle.toLowerCase().includes(q) ||
            i.keywords.toLowerCase().includes(q))
      )
      .slice(0, 4);
  }, [items, q]);

  const benefitItems = React.useMemo(() => {
    const pool = items.filter((i) => i.kind === "benefit");
    if (!q) {
      // Show diverse countries by default instead of 5 items from one city
      const seenCountries = new Set<string>();
      const diverse: QuickSearchItem[] = [];
      for (const item of pool) {
        const key = item.subtitle.split("•")[0]?.trim() ?? item.id;
        if (!seenCountries.has(key)) {
          seenCountries.add(key);
          diverse.push(item);
        }
        if (diverse.length >= 4) break;
      }
      return diverse;
    }
    return pool
      .filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.subtitle.toLowerCase().includes(q) ||
          i.keywords.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [items, q]);

  const flatResults = React.useMemo(
    () => [...countryItems, ...guideAndToolItems, ...benefitItems],
    [countryItems, guideAndToolItems, benefitItems]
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

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (flatResults.length === 0) return;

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
        handleClose();
        router.push(target.href);
      }
    }
  };

  const hasResults = flatResults.length > 0;
  const guideOffset = countryItems.length;
  const benefitOffset = countryItems.length + guideAndToolItems.length;

  return (
    <NativeDialog
      open={open}
      onClose={handleClose}
      title="חיפוש מהיר במוצ׳ילר"
      subtitle="חפש יעד, נושא ממדריך פרו (ויזה, כספומט, מאצ׳ו פיצ׳ו) או הטבת מוצ׳יקארד"
    >
      <div className="space-y-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(-1);
            }}
            onKeyDown={handleInputKeyDown}
            aria-label="חיפוש יעד, מדריך או הטבה"
            placeholder="למשל: פרו, מאצ׳ו פיצ׳ו, ריו, בואנוס איירס, MuchiBus..."
            className="h-11 w-full rounded-lg border border-border bg-background ps-10 pe-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveIndex(-1);
              }}
              aria-label="נקה חיפוש"
              className="absolute end-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {!hasResults ? (
          <div className="rounded-xl border border-border bg-muted/40 p-5 text-center space-y-1">
            <div className="text-sm font-extrabold text-foreground">
              לא נמצאו תוצאות עבור &quot;{query}&quot;
            </div>
            <p className="text-xs text-muted-foreground">
              נסה לחפש &quot;פרו&quot;, &quot;קוסקו&quot;, &quot;ריו&quot;, &quot;אוטובוס&quot; או &quot;כשר&quot;.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {countryItems.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                  <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>יעדים ומדריכי מדינות</span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {countryItems.map((item, idx) => {
                    const isSelected = resolvedActiveIndex === idx;
                    return (
                      <Link
                        key={item.id}
                        ref={(el) => {
                          itemRefs.current[idx] = el;
                        }}
                        href={item.href}
                        onClick={handleClose}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className={cn(
                          "flex items-center justify-between gap-2 rounded-xl border bg-background p-2.5 transition",
                          isSelected
                            ? "border-primary bg-primary-soft/50 ring-1 ring-primary/30"
                            : "border-border hover:border-primary"
                        )}
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-bold text-foreground">
                            {item.title}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {item.subtitle}
                          </div>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-muted-foreground rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {guideAndToolItems.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>פרקי מדריכים וכלים למטייל</span>
                </div>
                <div className="space-y-1.5">
                  {guideAndToolItems.map((item, idx) => {
                    const globalIdx = guideOffset + idx;
                    const isSelected = resolvedActiveIndex === globalIdx;
                    return (
                      <Link
                        key={item.id}
                        ref={(el) => {
                          itemRefs.current[globalIdx] = el;
                        }}
                        href={item.href}
                        onClick={handleClose}
                        onMouseEnter={() => setActiveIndex(globalIdx)}
                        className={cn(
                          "flex items-center justify-between gap-2 rounded-xl border bg-background px-3 py-2 transition",
                          isSelected
                            ? "border-primary bg-primary-soft/50 ring-1 ring-primary/30"
                            : "border-border hover:border-primary"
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

            {benefitItems.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                  <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>הטבות מוצ׳יקארד נבחרות</span>
                </div>
                <div className="space-y-1.5">
                  {benefitItems.map((item, idx) => {
                    const globalIdx = benefitOffset + idx;
                    const isSelected = resolvedActiveIndex === globalIdx;
                    return (
                      <Link
                        key={item.id}
                        ref={(el) => {
                          itemRefs.current[globalIdx] = el;
                        }}
                        href={item.href}
                        onClick={handleClose}
                        onMouseEnter={() => setActiveIndex(globalIdx)}
                        className={cn(
                          "flex items-center justify-between gap-2 rounded-xl border bg-background px-3 py-2 transition",
                          isSelected
                            ? "border-primary bg-primary-soft/50 ring-1 ring-primary/30"
                            : "border-border hover:border-primary"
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
                          <Badge variant="accent" className="shrink-0">
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </NativeDialog>
  );
}
