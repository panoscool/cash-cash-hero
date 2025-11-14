import { fetcher } from "@/config/fetcher";

export async function fetchCurrencyExchange(params: {
  fromCurrency: string;
  toCurrency: string;
}) {
  return await fetcher({
    method: "GET",
    path: "/api/currency-exchange",
    params,
  });
}
