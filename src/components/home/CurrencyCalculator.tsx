"use client";

import * as React from "react";
import { ArrowLeftRight, Calculator } from "lucide-react";
import type { CurrencyRate } from "@/types/muchiler";

interface CurrencyCalculatorProps {
  rates: CurrencyRate[];
  isLive?: boolean;
  updatedLabel?: string;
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

  const selectedCurrency =
    rates.find((r) => r.code === selectedCode) ?? rates[0];

  if (!selectedCurrency || !selectedCurrency.rateFromIls) {
    return null;
  }

  const numericAmount = Number.parseFloat(amountStr) || 0;

  const convertedValue =
    direction === "ilsToForeign"
      ? numericAmount * selectedCurrency.rateFromIls
      : numericAmount / selectedCurrency.rateFromIls;

  const formattedResult = new Intl.NumberFormat("he-IL", {
    maximumFractionDigits: convertedValue >= 100 ? 0 : 2,
  }).format(convertedValue);

  const quickPresets =
    direction === "ilsToForeign" ? [50, 100, 300, 1000] : [20, 50, 100, 500];

  const activeSymbol =
    direction === "ilsToForeign" ? "₪" : selectedCurrency.symbol;
  const resultSymbol =
    direction === "ilsToForeign" ? selectedCurrency.symbol : "₪";

  return (
    <div className="rounded-xl border border-border bg-card p-4 sm:p-5 space-y-3.5">
      {/* Row 1: Compact Header + Live Badge + Direction Toggle + Currency Chips */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
              <Calculator className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 space-y-0.5">
              <h3 className="font-heading text-base font-bold text-foreground leading-tight truncate">
                מחשבון מט״ח מהיר
              </h3>
              <div className="flex items-center gap-1.5">
                {isLive ? (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-nature-soft px-2 py-0.5 text-[11px] font-semibold text-nature-soft-foreground">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-nature"
                      aria-hidden="true"
                    />
                    <span>{updatedLabel}</span>
                  </span>
                ) : (
                  <span className="text-[11px] font-medium text-muted-foreground truncate">
                    {updatedLabel}
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setDirection((prev) =>
                prev === "ilsToForeign" ? "foreignToIls" : "ilsToForeign"
              )
            }
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border bg-muted px-2.5 py-1.5 text-xs font-semibold text-foreground hover:border-primary/40 hover:text-primary transition cursor-pointer"
          >
            <ArrowLeftRight
              className="h-3.5 w-3.5 text-primary"
              aria-hidden="true"
            />
            <span>הפוך</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {rates.map((rate) => {
            const active = rate.code === selectedCode;
            return (
              <button
                key={rate.code}
                type="button"
                onClick={() => setSelectedCode(rate.code)}
                aria-pressed={active}
                dir="ltr"
                className={`inline-flex shrink-0 items-center rounded-lg border px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-muted"
                }`}
              >
                {rate.code}
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 2: Compact Input + Converted Result + Quick Presets */}
      <div className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-stretch">
          <div className="space-y-1">
            <label
              htmlFor="fx-amount-input"
              className="block text-xs font-semibold text-muted-foreground"
            >
              {direction === "ilsToForeign"
                ? "סכום בשקלים (₪)"
                : `סכום ב${selectedCurrency.nameHe}`}
            </label>
            <div className="flex items-center rounded-lg border border-border bg-background px-3 py-2 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
              <input
                id="fx-amount-input"
                type="number"
                inputMode="decimal"
                value={amountStr}
                onChange={(e) => setAmountStr(e.target.value)}
                className="w-full min-w-0 bg-transparent text-sm font-bold tabular-nums text-start text-foreground focus:outline-none"
              />
              <span
                dir="ltr"
                className="ms-2 shrink-0 text-xs font-bold text-muted-foreground select-none"
              >
                {activeSymbol}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-lg border border-border bg-muted px-3.5 py-2">
            <div className="min-w-0">
              <div className="text-xs font-bold text-primary truncate">
                {direction === "ilsToForeign"
                  ? selectedCurrency.nameHe
                  : "בשקלים (₪)"}
              </div>
              <div
                dir="ltr"
                className="text-[11px] text-muted-foreground tabular-nums text-start"
              >
                1 ₪ ≈ {selectedCurrency.rateFromIls} {selectedCurrency.code}
              </div>
            </div>
            <div
              dir="ltr"
              className="shrink-0 text-base sm:text-lg font-extrabold text-foreground tabular-nums tracking-tight"
            >
              {formattedResult}{" "}
              <span className="text-xs font-semibold text-muted-foreground">
                {resultSymbol}
              </span>
            </div>
          </div>
        </div>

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
              className="rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] font-semibold text-foreground hover:border-primary/40 hover:bg-muted transition cursor-pointer"
            >
              {preset} {activeSymbol}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
