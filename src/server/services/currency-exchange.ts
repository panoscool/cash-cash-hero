import "server-only";

import { cache } from "react";
import type { FloatRateResponse } from "@/lib/types/common";

// example: https://www.floatrates.com/daily/eur.json
export const _getExchangeRate = async (
  fromCurrency: string,
  toCurrency: string,
) => {
  const res = await fetch(
    `https://www.floatrates.com/daily/${fromCurrency.toLowerCase()}.json`,
  );
  const data: FloatRateResponse = await res.json();

  return data[toCurrency.toLowerCase()];
};

export const cachedExchangeRates = cache(_getExchangeRate);

export const exchangeAmountFromTo = async (
  amount: number,
  fromCurrency: string,
  toCurrency: string,
) => {
  const data = await cachedExchangeRates(fromCurrency, toCurrency);

  return Number((amount * data.rate).toFixed(2));
};
