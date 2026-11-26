"use client";

import * as React from "react";
import { ArrowLeftRight, Calculator } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { CurrencyRate } from "@/types/muchiler";

interface CurrencyCalculatorProps {
  rates: CurrencyRate[];
}

export function CurrencyCalculator({ rates }: CurrencyCalculatorProps) {
  const [selectedCode, setSelectedCode] = React.useState("PEN");
  const [amountStr, setAmountStr] = React.useState("100");
  const [direction, setDirection] = React.useState<"ilsToForeign" | "foreignToIls">(
    "ilsToForeign"
  );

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

  return (
    <Card className="p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <Calculator className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-base font-extrabold text-foreground">
              מחשבון מט״ח מהיר ליבשת
            </h2>
            <p className="text-xs text-muted-foreground">
              {direction === "foreignToIls"
                ? "המרה מיידית ממטבעות דרום אמריקה ודולר לשקל (₪)"
                : "המרה מיידית משקל (₪) למטבעות דרום אמריקה ודולר"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            setDirection((prev) =>
              prev === "ilsToForeign" ? "foreignToIls" : "ilsToForeign"
            )
          }
          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-muted/60 px-3 py-1.5 text-xs font-bold text-foreground hover:bg-muted transition cursor-pointer"
        >
          <ArrowLeftRight className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <span>הפוך כיוון המרה</span>
        </button>
      </div>

      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {rates.map((rate) => {
          const active = rate.code === selectedCode;
          return (
            <button
              key={rate.code}
              type="button"
              onClick={() => setSelectedCode(rate.code)}
              aria-pressed={active}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                active
                  ? "border-primary bg-primary text-primary-foreground shadow-xs"
                  : "border-border bg-background text-foreground hover:bg-muted"
              }`}
            >
              <span aria-hidden="true">{rate.flag}</span>
              <span>{rate.code}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
        <div className="space-y-1.5">
          <label
            htmlFor="fx-amount-input"
            className="block text-xs font-extrabold text-foreground"
          >
            {direction === "ilsToForeign"
              ? `סכום בשקלים (₪)`
              : `סכום ב${selectedCurrency.nameHe} (${selectedCurrency.symbol})`}
          </label>
          <div className="relative">
            <input
              id="fx-amount-input"
              type="number"
              value={amountStr}
              onChange={(e) => setAmountStr(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-extrabold tabular-nums text-start text-foreground shadow-xs focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <span className="absolute start-3.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground pointer-events-none">
              {direction === "ilsToForeign" ? "₪" : selectedCurrency.symbol}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-primary/30 bg-primary-soft/40 p-3.5 flex flex-col justify-center space-y-1">
          <div className="text-[11px] font-bold text-primary">
            {direction === "ilsToForeign"
              ? `שווי מוערך ב${selectedCurrency.nameHe}`
              : `שווי מוערך בשקלים`}
          </div>
          <div className="text-xl sm:text-2xl font-black text-foreground tabular-nums tracking-tight">
            {formattedResult}{" "}
            <span className="text-sm font-bold text-muted-foreground">
              {direction === "ilsToForeign" ? selectedCurrency.symbol : "₪"}
            </span>
          </div>
          <div className="text-[10px] text-muted-foreground">
            1 ₪ ≈ {selectedCurrency.rateFromIls} {selectedCurrency.code} • שער יציג להמחשה
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1.5 pt-1">
        <span className="text-[11px] font-bold text-muted-foreground">סכומים מהירים:</span>
        {quickPresets.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setAmountStr(preset.toString())}
            className="rounded-lg border border-border bg-muted/50 px-2.5 py-1 text-[11px] font-bold text-foreground hover:bg-muted transition cursor-pointer"
          >
            {preset} {direction === "ilsToForeign" ? "₪" : selectedCurrency.symbol}
          </button>
        ))}
      </div>
    </Card>
  );
}
