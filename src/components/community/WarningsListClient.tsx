"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Bdi, renderBidiText } from "@/components/ui/bdi";
import { InfoCard } from "@/components/ui/info-card";
import { cn } from "@/lib/utils";

export interface WarningItem {
  id: string;
  countrySlug: string;
  countryNameHe: string;
  location: string;
  title: string;
  details: string;
}

const INITIAL_VISIBLE_COUNT = 4;

function WarningsDeepLinkSync({
  onMatch,
}: {
  onMatch: (warnId: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const warnParam = searchParams.get("warn");

  React.useEffect(() => {
    const hashId =
      typeof window !== "undefined" && window.location.hash.startsWith("#warn-")
        ? window.location.hash.slice(1)
        : null;
    const targetId = warnParam || hashId;
    if (targetId) {
      onMatch(targetId);
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    }
  }, [onMatch, warnParam]);

  return null;
}

/**
 * Progressive-disclosure grid for standard field warnings / dis-recommendations:
 * - Renders ALL warnings in SSR DOM with `#warn-id` anchors so search/deep links never fail.
 * - Filters cleanly by country and auto-expands when navigated via `?warn=` or `#warn-...`.
 */
export function WarningsListClient({
  warnings,
}: {
  warnings: WarningItem[];
}) {
  const [expanded, setExpanded] = React.useState(false);
  const [selectedCountry, setSelectedCountry] = React.useState<string>("all");
  const [highlightedId, setHighlightedId] = React.useState<string | null>(null);

  const countries = React.useMemo(() => {
    const seen = new Map<string, string>();
    for (const w of warnings) {
      if (!seen.has(w.countrySlug)) {
        seen.set(w.countrySlug, w.countryNameHe);
      }
    }
    return Array.from(seen.entries()).map(([slug, nameHe]) => ({
      slug,
      nameHe,
    }));
  }, [warnings]);

  const handleDeepLinkMatch = React.useCallback((warnId: string | null) => {
    if (!warnId) return;
    setExpanded(true);
    setSelectedCountry("all");
    setHighlightedId(warnId);
  }, []);

  const filteredWarnings = React.useMemo(() => {
    if (selectedCountry === "all") return warnings;
    return warnings.filter((w) => w.countrySlug === selectedCountry);
  }, [selectedCountry, warnings]);

  const isCollapsed = !expanded && selectedCountry === "all";
  const remainingCount = filteredWarnings.length - INITIAL_VISIBLE_COUNT;

  return (
    <div className="space-y-4">
      <React.Suspense fallback={null}>
        <WarningsDeepLinkSync onMatch={handleDeepLinkMatch} />
      </React.Suspense>

      {countries.length > 1 && (
        <div
          role="group"
          aria-label="סינון אזהרות לפי מדינה"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedCountry === "all"}
            onClick={() => setSelectedCountry("all")}
            className={cn(
              "h-9 rounded-lg border px-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
              selectedCountry === "all"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-card-edge bg-card text-heading hover:bg-primary-soft"
            )}
          >
            כל המדינות <Bdi>({warnings.length})</Bdi>
          </button>
          {countries.map((c) => {
            const active = selectedCountry === c.slug;
            return (
              <button
                key={c.slug}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCountry(c.slug)}
                className={cn(
                  "h-9 rounded-lg border px-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-card-edge bg-card text-heading hover:bg-primary-soft"
                )}
              >
                {c.nameHe}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filteredWarnings.map((warn, idx) => {
          const isHiddenWhileCollapsed =
            isCollapsed && idx >= INITIAL_VISIBLE_COUNT;
          const isHighlighted = highlightedId === warn.id;

          return (
            <div
              key={warn.id}
              id={warn.id}
              className={cn(
                "scroll-mt-24 rounded-xl transition-shadow",
                isHiddenWhileCollapsed && "hidden",
                isHighlighted && "ring-2 ring-primary ring-offset-2"
              )}
            >
              <InfoCard
                tier="caution"
                eyebrow="שימו לב · דיס-המלצה"
                location={warn.location}
                title={warn.title}
                className="h-full"
              >
                <p>{renderBidiText(warn.details)}</p>
              </InfoCard>
            </div>
          );
        })}
      </div>

      {selectedCountry === "all" && remainingCount > 0 && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-card-edge bg-card px-4 text-sm font-bold text-primary shadow-card transition hover:border-primary/50 hover:bg-primary-soft"
          >
            <span>
              {expanded ? (
                "צמצום הרשימה"
              ) : (
                <>
                  הצגת עוד <Bdi>{remainingCount}</Bdi> דיווחים מהשטח
                </>
              )}
            </span>
            {expanded ? (
              <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}
