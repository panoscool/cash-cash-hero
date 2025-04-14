import "server-only";

import { cache } from "react";
import { fetcher } from "@/config/fetcher";
import { FloatRateResponse } from "@/lib/types/common";

// example: https://www.floatrates.com/daily/eur.json
export const _getExchangeRate = async (fromCurrency: string, toCurrency: string) => {
  const data = await fetcher<FloatRateResponse>(
    `https://www.floatrates.com/daily/${fromCurrency.toLowerCase()}.json`
  );

  return data[toCurrency.toLowerCase()];
};

export const cachedExchangeRates = cache(_getExchangeRate);

export const exchangeAmountFromTo = async (
  amount: number,
  fromCurrency: string,
  toCurrency: string
) => {
  const data = await cachedExchangeRates(fromCurrency, toCurrency);

  return Number((amount * data.rate).toFixed(2));
};
