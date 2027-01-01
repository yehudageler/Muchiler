"use client";

import * as React from "react";
import Link from "next/link";
import * as m from "motion/react-m";
import {
  ArrowUpDown,
  Calculator,
  Check,
  ChevronDown,
  ChevronLeft,
} from "lucide-react";
import { Bdi, SPRING_SNAPPY } from "@/components/motion/MotionPrimitives";
import { CountryFlag } from "@/components/ui/country-flag";
import { cn } from "@/lib/utils";
import type { CurrencyRate } from "@/types/muchiler";

interface CurrencyCalculatorProps {
  rates: CurrencyRate[];
  isLive?: boolean;
  updatedLabel?: string;
  className?: string;
}

const ILS_CURRENCY: CurrencyRate = {
  code: "ILS",
  nameHe: "שקל ישראלי",
  symbol: "₪",
  flag: "🇮🇱",
  rateFromIls: 1,
};

const CODE_TO_FLAG_SLUG: Record<string, string> = {
  PEN: "peru",
  BRL: "brazil",
  ARS: "argentina",
  COP: "colombia",
  MXN: "mexico",
  CLP: "chile",
};

function CurrencyFlagIcon({
  code,
  flag,
  className,
}: {
  code: string;
  flag: string;
  className?: string;
}) {
  const baseClass = cn(
    "w-[22px] h-[15px] rounded-[2px] shrink-0 ring-1 ring-black/10",
    className
  );

  if (code === "ILS") {
    return (
      <svg viewBox="0 0 21 15" className={baseClass} aria-hidden="true">
        <rect width="21" height="15" x="0" y="0" fill="#FFFFFF" />
        <rect width="21" height="2.2" x="0" y="1.6" fill="#0038B8" />
        <rect width="21" height="2.2" x="0" y="11.2" fill="#0038B8" />
        <polygon
          points="10.5,4.8 12.8,8.8 8.2,8.8"
          fill="none"
          stroke="#0038B8"
          strokeWidth="0.9"
        />
        <polygon
          points="10.5,10.2 12.8,6.2 8.2,6.2"
          fill="none"
          stroke="#0038B8"
          strokeWidth="0.9"
        />
      </svg>
    );
  }

  if (code === "USD") {
    return (
      <svg viewBox="0 0 21 15" className={baseClass} aria-hidden="true">
        <rect width="21" height="15" x="0" y="0" fill="#FFFFFF" />
        <rect width="21" height="1.5" x="0" y="0" fill="#B22234" />
        <rect width="21" height="1.5" x="0" y="3" fill="#B22234" />
        <rect width="21" height="1.5" x="0" y="6" fill="#B22234" />
        <rect width="21" height="1.5" x="0" y="9" fill="#B22234" />
        <rect width="21" height="1.5" x="0" y="12" fill="#B22234" />
        <rect width="9.5" height="8.2" x="0" y="0" fill="#3C3B6E" />
      </svg>
    );
  }

  const slug = CODE_TO_FLAG_SLUG[code];
  if (slug) {
    return <CountryFlag slug={slug} className={className} />;
  }

  return (
    <span aria-hidden="true" className="text-sm leading-none">
      {flag}
    </span>
  );
}

interface CurrencySelectProps {
  currencies: CurrencyRate[];
  value: string;
  onChange: (code: string) => void;
  ariaLabel: string;
  buttonClassName?: string;
  placement?: "down" | "up";
}

function CurrencySelect({
  currencies,
  value,
  onChange,
  ariaLabel,
  buttonClassName,
  placement = "down",
}: CurrencySelectProps) {
  const [open, setOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const listRef = React.useRef<HTMLDivElement>(null);
  const listboxId = React.useId();
  const getOptionId = (idx: number) => `${listboxId}-option-${idx}`;

  const selectedIndex = Math.max(
    0,
    currencies.findIndex((c) => c.code === value)
  );
  const selected = currencies[selectedIndex] ?? currencies[0];

  React.useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  React.useEffect(() => {
    if (!open || !listRef.current) return;
    const optionEl = listRef.current.children[activeIndex] as
      | HTMLElement
      | undefined;
    optionEl?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  if (!selected) return null;

  const openMenu = () => {
    setActiveIndex(selectedIndex);
    setOpen(true);
  };

  const selectCode = (code: string) => {
    onChange(code);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowUp" ||
        e.key === "Enter" ||
        e.key === " "
      ) {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % currencies.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex(
          (prev) => (prev - 1 + currencies.length) % currencies.length
        );
        break;
      case "Home":
        e.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        e.preventDefault();
        setActiveIndex(currencies.length - 1);
        break;
      case "Enter":
      case " ": {
        e.preventDefault();
        const target = currencies[activeIndex];
        if (target) selectCode(target.code);
        break;
      }
      case "Tab":
        setOpen(false);
        break;
    }
  };

  return (
    <div
      ref={containerRef}
      onKeyDown={handleKeyDown}
      className="relative shrink-0"
    >
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-activedescendant={open ? getOptionId(activeIndex) : undefined}
        aria-label={ariaLabel}
        onClick={() => (open ? setOpen(false) : openMenu())}
        className={cn(
          "inline-flex h-11 items-center gap-2 rounded-full border border-card-edge px-3 text-sm font-bold text-heading transition-colors hover:border-primary/40 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          buttonClassName
        )}
      >
        <CurrencyFlagIcon code={selected.code} flag={selected.flag} />
        <Bdi>{selected.code}</Bdi>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-muted-foreground transition-transform duration-150",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          className={cn(
            "absolute start-0 z-30 w-60 max-w-[calc(100vw-3rem)] max-h-72 overflow-y-auto rounded-xl border border-card-edge bg-card p-1.5 shadow-lg",
            placement === "up" ? "bottom-full mb-1.5" : "top-full mt-1.5"
          )}
        >
          {currencies.map((c, idx) => {
            const isSelected = c.code === selected.code;
            const isActive = idx === activeIndex;
            return (
              <button
                key={c.code}
                id={getOptionId(idx)}
                type="button"
                tabIndex={-1}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => selectCode(c.code)}
                className={cn(
                  "flex w-full items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-start text-sm transition-colors cursor-pointer",
                  isActive && !isSelected && "bg-muted/80",
                  isSelected
                    ? "bg-primary-soft/60 text-primary-soft-foreground"
                    : "text-foreground hover:bg-muted/80"
                )}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <CurrencyFlagIcon code={c.code} flag={c.flag} />
                  <Bdi className="shrink-0 font-bold text-heading">
                    {c.code}
                  </Bdi>
                  <span className="truncate text-sm text-muted-foreground">
                    {c.nameHe}
                  </span>
                </span>
                {isSelected && (
                  <Check
                    className="h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function parseSafeAmount(raw: string): number {
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
}

export function CurrencyCalculator({
  rates,
  isLive = false,
  updatedLabel = "שער יציג להמחשה",
  className,
}: CurrencyCalculatorProps) {
  const allCurrencies = React.useMemo(
    () => [
      ILS_CURRENCY,
      ...rates.filter((r) => r.code !== "ILS" && r.rateFromIls > 0),
    ],
    [rates]
  );

  const defaultFromCode = React.useMemo(
    () => rates.find((r) => r.code === "PEN")?.code ?? rates[0]?.code ?? "USD",
    [rates]
  );

  const [fromCode, setFromCode] = React.useState(defaultFromCode);
  const [toCode, setToCode] = React.useState("ILS");
  const [amountStr, setAmountStr] = React.useState("100");
  const [swapCount, setSwapCount] = React.useState(0);

  const fromCurrency =
    allCurrencies.find((c) => c.code === fromCode) ?? allCurrencies[0];
  const toCurrency =
    allCurrencies.find((c) => c.code === toCode) ??
    allCurrencies[1] ??
    allCurrencies[0];

  if (!fromCurrency || !toCurrency || !fromCurrency.rateFromIls) {
    return null;
  }

  const crossRate = toCurrency.rateFromIls / fromCurrency.rateFromIls;
  const numericAmount = parseSafeAmount(amountStr);
  const convertedValue = numericAmount * crossRate;

  const formattedResult = new Intl.NumberFormat("he-IL", {
    maximumFractionDigits: convertedValue >= 100 ? 0 : 2,
  }).format(convertedValue);

  const formattedCrossRate = new Intl.NumberFormat("he-IL", {
    minimumFractionDigits: 2,
    maximumFractionDigits: crossRate >= 0.1 ? 2 : 4,
  }).format(crossRate);

  const handleFromChange = (nextCode: string) => {
    if (nextCode === toCurrency.code) {
      setToCode(fromCurrency.code);
    }
    setFromCode(nextCode);
  };

  const handleToChange = (nextCode: string) => {
    if (nextCode === fromCurrency.code) {
      setFromCode(toCurrency.code);
    }
    setToCode(nextCode);
  };

  const handleSwap = () => {
    setFromCode(toCurrency.code);
    setToCode(fromCurrency.code);
    setSwapCount((c) => c + 1);
  };

  return (
    <div
      className={cn(
        "flex min-w-0 max-w-full flex-col gap-3.5 overflow-visible rounded-2xl border border-card-edge bg-card p-4 shadow-card sm:p-5",
        className
      )}
    >
      {/* Header + Live Status */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
            <Calculator className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="font-heading text-base font-bold leading-tight text-heading truncate">
            מחשבון מט״ח מהיר
          </h3>
        </div>

        {isLive ? (
          <span className="inline-flex items-center gap-1.5 rounded-md bg-nature-soft px-2.5 py-0.5 text-sm font-semibold text-nature-soft-foreground">
            <span
              className="h-1.5 w-1.5 rounded-full bg-nature"
              aria-hidden="true"
            />
            <span>{updatedLabel}</span>
          </span>
        ) : (
          <span className="text-sm font-medium text-muted-foreground">
            {updatedLabel}
          </span>
        )}
      </div>

      {/* XE-style Compact Cross-Currency Conversion Block */}
      <div className="relative flex flex-1 flex-col divide-y divide-border overflow-visible rounded-xl border border-border transition-colors focus-within:border-primary/50">
        {/* Source Row */}
        <div className="flex flex-1 flex-col justify-center gap-1.5 rounded-t-[11px] bg-card px-4 pt-3.5 pb-6">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-sm font-medium text-muted-foreground">
              {fromCurrency.nameHe}
            </span>
            <label
              htmlFor="fx-amount-input"
              className="text-sm font-semibold text-muted-foreground"
            >
              סכום
            </label>
          </div>

          <div className="flex items-center justify-between gap-3">
            <CurrencySelect
              currencies={allCurrencies}
              value={fromCurrency.code}
              onChange={handleFromChange}
              ariaLabel="בחירת מטבע מקור"
              buttonClassName="bg-muted/70"
              placement="down"
            />

            <div
              dir="ltr"
              className="flex min-h-12 min-w-0 flex-1 items-baseline justify-start gap-1.5 rounded-lg border border-card-edge bg-surface/60 px-3 py-1.5 transition-colors focus-within:border-primary focus-within:bg-background focus-within:ring-2 focus-within:ring-primary/15"
            >
              <span className="shrink-0 text-lg font-bold text-muted-foreground select-none sm:text-xl">
                {fromCurrency.symbol}
              </span>
              <input
                id="fx-amount-input"
                type="number"
                min="0"
                inputMode="decimal"
                value={amountStr}
                onFocus={(e) => e.currentTarget.select()}
                onChange={(e) => {
                  const next = e.target.value;
                  if (next.startsWith("-")) return;
                  setAmountStr(next);
                }}
                className="w-full min-w-0 bg-transparent text-left text-2xl font-bold tabular-nums text-heading focus:outline-none sm:text-[26px] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>
          </div>
        </div>

        {/* Target Row */}
        <div className="flex flex-1 flex-col justify-center gap-1.5 rounded-b-[11px] bg-muted/50 px-4 pt-6 pb-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-sm font-medium text-muted-foreground">
              {toCurrency.nameHe}
            </span>
            <span className="text-sm font-semibold text-muted-foreground">
              מקבלים בערך
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <CurrencySelect
              currencies={allCurrencies}
              value={toCurrency.code}
              onChange={handleToChange}
              ariaLabel="בחירת מטבע יעד"
              buttonClassName="bg-card"
              placement="up"
            />

            <div
              dir="ltr"
              aria-live="polite"
              className="flex min-w-0 flex-1 items-baseline justify-start gap-1.5"
            >
              <span className="shrink-0 text-2xl font-bold text-primary/80 sm:text-3xl">
                {toCurrency.symbol}
              </span>
              <span className="min-w-0 truncate text-3xl font-extrabold tracking-tight tabular-nums text-primary sm:text-4xl">
                {formattedResult}
              </span>
            </div>
          </div>
        </div>

        {/* Center Swap Button on Divider */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 flex -translate-y-1/2 justify-center">
          <m.button
            type="button"
            onClick={handleSwap}
            whileTap={{ scale: 0.92 }}
            aria-label="החלף כיוון המרה"
            title="החלף כיוון המרה"
            className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-card-edge bg-card text-primary shadow-card transition-colors hover:border-primary/50 hover:bg-primary-soft cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <m.span
              animate={{ rotate: swapCount * 180 }}
              transition={SPRING_SNAPPY}
              className="inline-flex"
            >
              <ArrowUpDown className="h-4 w-4" aria-hidden="true" />
            </m.span>
          </m.button>
        </div>
      </div>

      {/* Sharp Cross-Rate Line */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <Bdi className="font-bold text-heading tabular-nums">
          1 {fromCurrency.code} = {formattedCrossRate} {toCurrency.code}
        </Bdi>
        <span className="text-muted-foreground">שער המרה צולב</span>
      </div>

      {/* Tip Footer */}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3 text-sm">
        <span className="text-muted-foreground">
          טיפ לחיסכון בשטח: שלבו משיכות בכספומטים ללא עמלה וכרטיס{" "}
          <Bdi className="font-semibold text-heading">Max 1%</Bdi>
        </span>
        <Link
          href="/tools#max-card"
          className="inline-flex items-center gap-0.5 font-bold text-primary hover:underline"
        >
          <span>לפרטי כרטיס <Bdi>Max</Bdi></span>
          <ChevronLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
