"use client";

import * as React from "react";
import Link from "next/link";
import * as m from "motion/react-m";
import { ArrowLeftRight, Calculator, ChevronLeft } from "lucide-react";
import { Bdi, SPRING_SNAPPY } from "@/components/motion/MotionPrimitives";
import type { CurrencyRate } from "@/types/muchiler";

interface CurrencyCalculatorProps {
  rates: CurrencyRate[];
  isLive?: boolean;
  updatedLabel?: string;
}

const COUNTRY_SHORT_NAMES: Record<string, string> = {
  PEN: "פרו",
  USD: "ארה״ב",
  BRL: "ברזיל",
  ARS: "ארגנטינה",
  COP: "קולומביה",
  MXN: "מקסיקו",
  CLP: "צ׳ילה",
};

const FOREIGN_PRESETS_BY_CODE: Record<string, number[]> = {
  COP: [20000, 50000, 100000, 250000],
  ARS: [5000, 10000, 25000, 50000],
  CLP: [5000, 10000, 25000, 50000],
  MXN: [100, 250, 500, 2000],
};

function getQuickPresets(
  direction: "ilsToForeign" | "foreignToIls",
  code: string
): number[] {
  if (direction === "ilsToForeign") {
    return [50, 100, 300, 1000];
  }
  return FOREIGN_PRESETS_BY_CODE[code] ?? [20, 50, 100, 500];
}

function parseSafeAmount(raw: string): number {
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
}

export function CurrencyCalculator({
  rates,
  isLive = false,
  updatedLabel = "שער יציג להמחשה",
}: CurrencyCalculatorProps) {
  const [selectedCode, setSelectedCode] = React.useState("PEN");
  const [amountStr, setAmountStr] = React.useState("100");
  const [direction, setDirection] = React.useState<
    "ilsToForeign" | "foreignToIls"
  >("ilsToForeign");
  const [swapCount, setSwapCount] = React.useState(0);

  const selectedCurrency =
    rates.find((r) => r.code === selectedCode) ?? rates[0];

  if (!selectedCurrency || !selectedCurrency.rateFromIls) {
    return null;
  }

  const numericAmount = parseSafeAmount(amountStr);

  const convertedValue =
    direction === "ilsToForeign"
      ? numericAmount * selectedCurrency.rateFromIls
      : numericAmount / selectedCurrency.rateFromIls;

  const formattedResult = new Intl.NumberFormat("he-IL", {
    maximumFractionDigits: convertedValue >= 100 ? 0 : 2,
  }).format(convertedValue);

  const quickPresets = getQuickPresets(direction, selectedCurrency.code);

  const activeSymbol =
    direction === "ilsToForeign" ? "₪" : selectedCurrency.symbol;
  const activeCode = direction === "ilsToForeign" ? "ILS" : selectedCurrency.code;
  const resultSymbol =
    direction === "ilsToForeign" ? selectedCurrency.symbol : "₪";
  const resultCode = direction === "ilsToForeign" ? selectedCurrency.code : "ILS";

  const handleSelectCurrency = (code: string) => {
    setSelectedCode(code);
    if (direction === "foreignToIls") {
      const nextPresets = getQuickPresets("foreignToIls", code);
      const currVal = parseSafeAmount(amountStr);
      if (currVal < nextPresets[0] / 2 || currVal > nextPresets[3] * 10) {
        setAmountStr(String(nextPresets[1]));
      }
    }
  };

  const handleSwap = () => {
    const nextDir =
      direction === "ilsToForeign" ? "foreignToIls" : "ilsToForeign";
    setDirection(nextDir);
    setSwapCount((c) => c + 1);
    const nextPresets = getQuickPresets(nextDir, selectedCurrency.code);
    const currVal = parseSafeAmount(amountStr);
    if (
      nextDir === "foreignToIls" &&
      currVal < nextPresets[0] / 2
    ) {
      setAmountStr(String(nextPresets[1]));
    } else if (nextDir === "ilsToForeign" && currVal > 5000) {
      setAmountStr("100");
    }
  };

  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-card-edge bg-card p-4 sm:p-5 shadow-card space-y-3.5">
      {/* Header + Live Status */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
            <Calculator className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="font-heading text-base font-bold text-foreground leading-tight truncate">
            מחשבון מט״ח מהיר
          </h3>
        </div>

        {isLive ? (
          <span className="inline-flex items-center gap-1.5 rounded-md bg-nature-soft px-2.5 py-0.5 text-xs font-semibold text-nature-soft-foreground">
            <span
              className="h-1.5 w-1.5 rounded-full bg-nature"
              aria-hidden="true"
            />
            <span>{updatedLabel}</span>
          </span>
        ) : (
          <span className="text-xs font-medium text-muted-foreground">
            {updatedLabel}
          </span>
        )}
      </div>

      {/* Currency Selector Pills */}
      <div
        role="group"
        aria-label="בחירת מטבע יעד"
        className="flex min-w-0 items-center gap-1.5 overflow-x-auto no-scrollbar scroll-fade-end scroll-fade-end-mobile-only pe-6 sm:flex-wrap sm:overflow-visible sm:pe-0 pb-0.5"
      >
        {rates.map((rate) => {
          const active = rate.code === selectedCode;
          const countryShort = COUNTRY_SHORT_NAMES[rate.code] ?? rate.nameHe;
          return (
            <button
              key={rate.code}
              type="button"
              onClick={() => handleSelectCurrency(rate.code)}
              aria-pressed={active}
              className={`inline-flex shrink-0 min-h-10 sm:min-h-8 items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-muted"
              }`}
            >
              <span>{countryShort}</span>
              <span aria-hidden="true" className="opacity-60">
                ·
              </span>
              <Bdi>{rate.code}</Bdi>
            </button>
          );
        })}
      </div>

      {/* Wise-style 2 Balanced Conversion Panels + Tactile Swap Button */}
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-stretch gap-2">
        {/* Source Panel */}
        <div className="min-w-0 rounded-xl border border-border bg-background px-3.5 py-3 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="fx-amount-input"
              className="text-xs font-semibold text-muted-foreground"
            >
              סכום להמרה
            </label>
            <Bdi className="rounded-md bg-muted px-2 py-0.5 text-xs font-bold text-foreground">
              {activeCode}
            </Bdi>
          </div>

          <div
            dir="ltr"
            className="mt-1.5 flex items-baseline gap-1.5"
          >
            <span className="shrink-0 text-base sm:text-lg font-bold text-muted-foreground select-none">
              {activeSymbol}
            </span>
            <input
              id="fx-amount-input"
              type="number"
              min="0"
              inputMode="decimal"
              value={amountStr}
              onChange={(e) => {
                const next = e.target.value;
                if (next.startsWith("-")) return;
                setAmountStr(next);
              }}
              className="w-full min-w-0 bg-transparent text-lg sm:text-xl font-extrabold tabular-nums text-foreground focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
          </div>
        </div>

        {/* Center Tactile Swap Button */}
        <div className="flex items-center justify-center">
          <m.button
            type="button"
            onClick={handleSwap}
            whileTap={{ scale: 0.92 }}
            aria-label="החלף כיוון המרה"
            title="החלף כיוון המרה"
            className="inline-flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-border bg-card text-primary hover:border-primary/50 hover:bg-primary-soft/50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <m.span
              animate={{ rotate: swapCount * 180 }}
              transition={SPRING_SNAPPY}
              className="inline-flex items-center justify-center"
            >
              <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            </m.span>
          </m.button>
        </div>

        {/* Target Panel */}
        <div className="min-w-0 flex flex-col justify-between rounded-xl border border-border bg-muted px-3.5 py-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-muted-foreground">
              יוצא בערך
            </span>
            <Bdi className="rounded-md bg-primary-soft px-2 py-0.5 text-xs font-bold text-primary-soft-foreground">
              {resultCode}
            </Bdi>
          </div>

          <div className="mt-1.5 min-h-[28px] overflow-hidden">
            <div
              dir="ltr"
              aria-live="polite"
              className="flex items-baseline gap-1.5 text-lg sm:text-xl font-extrabold text-foreground tabular-nums"
            >
              <span className="shrink-0 text-base sm:text-lg font-bold text-primary">
                {resultSymbol}
              </span>
              <span className="truncate">{formattedResult}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer: Rate Reference + Quick Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-muted-foreground">
            מהיר:
          </span>
          {quickPresets.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setAmountStr(preset.toString())}
              dir="ltr"
              className="min-h-10 sm:min-h-8 rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-semibold text-foreground hover:border-primary/40 hover:bg-muted transition-colors cursor-pointer tabular-nums"
            >
              {new Intl.NumberFormat("he-IL").format(preset)} {activeSymbol}
            </button>
          ))}
        </div>

        <span className="text-xs font-medium text-muted-foreground">
          {selectedCurrency.nameHe} ·{" "}
          <Bdi className="font-semibold text-foreground">
            1 ₪ ≈ {selectedCurrency.rateFromIls} {selectedCurrency.code}
          </Bdi>
        </span>
      </div>

      <div className="border-t border-border/70 pt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-muted-foreground">
          טיפ לחיסכון בשטח: שלבו משיכות בכספומטים ללא עמלה וכרטיס{" "}
          <Bdi className="font-semibold text-heading">Max 1%</Bdi>
        </span>
        <Link
          href="/tools#max-card"
          className="inline-flex items-center gap-0.5 font-bold text-primary hover:underline"
        >
          <span>לפרטי כרטיס Max</span>
          <ChevronLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
