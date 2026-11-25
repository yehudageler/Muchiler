"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { NativeDialog } from "@/components/ui/native-dialog";
import { Badge } from "@/components/ui/badge";
import { COUNTRIES_DATA } from "@/data/countries";
import { MUCHICARD_BENEFITS_DATA } from "@/data/muchicard";

interface QuickSearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function QuickSearchModal({ open, onClose }: QuickSearchModalProps) {
  const [query, setQuery] = React.useState("");

  const q = query.trim().toLowerCase();

  const matchedCountries = COUNTRIES_DATA.filter(
    (c) =>
      !q ||
      c.nameHe.includes(q) ||
      c.nameEn.toLowerCase().includes(q) ||
      c.highlights.some((h) => h.includes(q))
  ).slice(0, 4);

  const matchedBenefits = MUCHICARD_BENEFITS_DATA.filter(
    (b) =>
      !q ||
      b.nameHe.includes(q) ||
      b.nameEn.toLowerCase().includes(q) ||
      b.city.includes(q) ||
      b.countryNameHe.includes(q)
  ).slice(0, 5);

  return (
    <NativeDialog
      open={open}
      onClose={onClose}
      title="חיפוש מהיר במוצ׳ילר"
      subtitle="חפש מדינה, עיר (קוסקו, ריו, בואנוס איירס) או הוסטל/הטבה"
    >
      <div className="space-y-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="למשל: פרו, קוסקו, ריוונדל, סלנטו, קרנבל..."
            className="h-11 w-full rounded-xl border border-border bg-background ps-10 pe-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold text-muted-foreground">
            יעדים ומדריכי מדינות
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {matchedCountries.map((country) => (
              <Link
                key={country.slug}
                href={`/countries/${country.slug}`}
                onClick={onClose}
                className="flex items-center justify-between rounded-xl border border-border bg-background p-2.5 hover:border-primary transition"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl" aria-hidden="true">
                    {country.flag}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-foreground">
                      {country.nameHe}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {country.isFullGuideReady
                        ? "מדריך מלא חי"
                        : `${country.benefitsCount}+ הטבות`}
                    </div>
                  </div>
                </div>
                <ArrowLeft
                  className="h-4 w-4 text-muted-foreground"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold text-muted-foreground">
            הטבות מוצ׳יקארד בולטות
          </div>
          <div className="space-y-1.5">
            {matchedBenefits.map((benefit) => (
              <Link
                key={benefit.id}
                href={`/muchicard?country=${benefit.countrySlug}`}
                onClick={onClose}
                className="flex items-center justify-between gap-2 rounded-xl border border-border bg-background px-3 py-2 hover:border-primary transition"
              >
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-foreground">
                    {benefit.nameHe} • {benefit.city}
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    {benefit.countryNameHe} • {benefit.categoryLabel}
                  </div>
                </div>
                <Badge variant="accent" className="shrink-0">
                  {benefit.discountBadge}
                </Badge>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </NativeDialog>
  );
}
