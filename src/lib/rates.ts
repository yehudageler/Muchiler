import { CACHE_TAGS } from "@/lib/cache";
import { getCurrencyRates } from "@/lib/data";
import type { CurrencyRate } from "@/types/muchiler";

export interface LiveCurrencyRatesResult {
  rates: CurrencyRate[];
  isLive: boolean;
  updatedLabel: string;
}

interface ExchangeRateApiResponse {
  result?: string;
  rates?: Record<string, number>;
  time_last_update_unix?: number;
}

function roundRate(value: number): number {
  if (value >= 100) return Math.round(value);
  if (value >= 10) return Number(value.toFixed(1));
  return Number(value.toFixed(2));
}

export async function getLiveCurrencyRates(): Promise<LiveCurrencyRatesResult> {
  const fallbackRates = await getCurrencyRates();

  try {
    const res = await fetch("https://open.er-api.com/v6/latest/ILS", {
      next: {
        revalidate: 86400,
        tags: [CACHE_TAGS.rates, CACHE_TAGS.tools],
      },
      signal: AbortSignal.timeout(2500),
    });

    if (!res.ok) {
      return {
        rates: fallbackRates,
        isLive: false,
        updatedLabel: "שער יציג להמחשה",
      };
    }

    const data = (await res.json()) as ExchangeRateApiResponse;
    if (data.result !== "success" || !data.rates) {
      return {
        rates: fallbackRates,
        isLive: false,
        updatedLabel: "שער יציג להמחשה",
      };
    }

    const apiRates = data.rates;
    const mergedRates = fallbackRates.map((item) => {
      const liveValue = apiRates[item.code];
      if (typeof liveValue === "number" && Number.isFinite(liveValue) && liveValue > 0) {
        return {
          ...item,
          rateFromIls: roundRate(liveValue),
        };
      }
      return item;
    });

    const formattedDate = data.time_last_update_unix
      ? new Intl.DateTimeFormat("he-IL", {
          day: "numeric",
          month: "short",
        }).format(new Date(data.time_last_update_unix * 1000))
      : null;

    return {
      rates: mergedRates,
      isLive: true,
      updatedLabel: formattedDate
        ? `שער יומי עדכני (${formattedDate})`
        : "שער יומי עדכני",
    };
  } catch {
    return {
      rates: fallbackRates,
      isLive: false,
      updatedLabel: "שער יציג להמחשה",
    };
  }
}
