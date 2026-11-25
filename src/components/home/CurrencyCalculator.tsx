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
              המרה מיידית משקל (₪) למטבעות דרום אמריקה ודולר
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
            className="block text-xs font-bold text-muted-foreground"
          >
            {direction === "ilsToForeign"
              ? "סכום בשקלים (₪ ILS)"
              : `סכום ב${selectedCurrency.nameHe} (${selectedCurrency.code})`}
          </label>
          <input
            id="fx-amount-input"
            type="number"
            inputMode="decimal"
            min="0"
            value={amountStr}
            onChange={(e) => setAmountStr(e.target.value)}
            dir="ltr"
            className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-base font-extrabold text-foreground focus:border-primary focus:outline-none"
          />
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {quickPresets.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAmountStr(String(preset))}
                className="rounded-lg border border-border bg-muted/50 px-2 py-0.5 text-[11px] font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-primary/20 bg-primary-soft/60 p-3.5 text-start">
          <div className="text-xs font-semibold text-primary-soft-foreground/80">
            {direction === "ilsToForeign"
              ? `שווה בערך ב${selectedCurrency.nameHe}:`
              : "שווה בערך בשקלים (₪):"}
          </div>
          <div
            dir="ltr"
            className="mt-1 text-2xl font-extrabold text-primary-soft-foreground text-end"
          >
            {direction === "ilsToForeign"
              ? `${formattedResult} ${selectedCurrency.symbol}`
              : `₪ ${formattedResult}`}
          </div>
          <div className="mt-1 text-[11px] text-primary-soft-foreground/75">
            טיפ: בגיהוץ בכרטיס Max Muchiler עמלת ההמרה היא 1% בלבד.
          </div>
        </div>
      </div>
    </Card>
  );
}
