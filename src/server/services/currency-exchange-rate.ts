import { fetcher } from "@/config/fetcher";

export const exchangeAmountFromTo = async (
  amount: number,
  fromCurrency: string,
  toCurrency: string
): Promise<number> => {
  const data: FloatRateResponse = await fetcher(
    `https://www.floatrates.com/daily/${fromCurrency.toLowerCase()}.json`
  );

  const rate = data[toCurrency.toLowerCase()].rate;

  return Number((amount * rate).toFixed(2));
};

// example: https://www.floatrates.com/daily/eur.json
interface FloatRateResponse {
  [key: string]: {
    code: string;
    alphaCode: string;
    numericCode: string;
    name: string;
    rate: number;
    date: Date;
    inverseRate: number;
  };
}
