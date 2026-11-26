"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { CountrySummary, MuchicardBenefit } from "@/types/muchiler";

interface HomeSearchTriggerProps {
  countries: CountrySummary[];
  benefits: MuchicardBenefit[];
}

export function HomeSearchTrigger({
  countries,
  benefits,
}: HomeSearchTriggerProps) {
  const [query, setQuery] = React.useState("");
  const [dismissed, setDismissed] = React.useState(false);
  const wrapperRef = React.useRef<HTMLDivElement>(null);

  const q = query.trim().toLowerCase();

  React.useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setDismissed(true);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDismissed(true);
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const countryHits = q
    ? countries.filter(
        (c) =>
          c.nameHe.includes(q) ||
          c.nameEn.toLowerCase().includes(q) ||
          c.highlights.some((h) => h.includes(q))
      )
    : [];

  const benefitHits = q
    ? benefits
        .filter(
          (b) =>
            b.nameHe.includes(q) ||
            b.nameEn.toLowerCase().includes(q) ||
            b.city.includes(q) ||
            b.countryNameHe.includes(q)
        )
        .slice(0, 4)
    : [];

  const showDropdown = q.length > 0 && !dismissed;

  return (
    <div ref={wrapperRef} className="relative mx-auto w-full max-w-xl">
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute start-4 h-4 w-4 text-slate-500"
          aria-hidden="true"
        />
        <input
          type="text"
          value={query}
          onFocus={() => setDismissed(false)}
          onChange={(e) => {
            setQuery(e.target.value);
            setDismissed(false);
          }}
          placeholder="חפש מדינה, עיר (קוסקו, ריו) או הטבה..."
          aria-label="חיפוש יעד או הטבה"
          className="h-12 w-full rounded-2xl border border-white/30 bg-white ps-11 pe-4 text-sm font-medium text-slate-900 shadow-lg placeholder:text-slate-500 focus:outline-2 focus:outline-accent"
        />
      </div>

      {showDropdown && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 rounded-2xl border border-border bg-card p-3 text-start text-card-foreground shadow-2xl space-y-2.5">
          {countryHits.length === 0 && benefitHits.length === 0 ? (
            <p className="px-2 py-1 text-xs text-muted-foreground">
              לא נמצאו תוצאות עבור &quot;{query}&quot; — נסה לחפש &quot;פרו&quot;,
              &quot;קוסקו&quot; או &quot;ריו&quot;.
            </p>
          ) : (
            <>
              {countryHits.map((c) => (
                <Link
                  key={c.slug}
                  href={`/countries/${c.slug}`}
                  onClick={() => setDismissed(true)}
                  className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2 hover:bg-muted transition"
                >
                  <span className="text-xs font-bold text-foreground">
                    {c.flag} מדריך {c.nameHe}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-primary">
                    <span>{c.isFullGuideReady ? "מדריך מלא" : "תצוגת יעד"}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
              {benefitHits.map((b) => (
                <Link
                  key={b.id}
                  href={`/muchicard?country=${b.countrySlug}&q=${encodeURIComponent(b.nameHe)}`}
                  onClick={() => setDismissed(true)}
                  className="flex items-center justify-between gap-2 rounded-xl border border-border px-3 py-2 hover:bg-muted/50 transition"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-foreground">
                      {b.nameHe} ({b.city})
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      מוצ׳יקארד {b.countryNameHe}
                    </div>
                  </div>
                  <Badge variant="accent" className="shrink-0">
                    {b.discountBadge}
                  </Badge>
                </Link>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
