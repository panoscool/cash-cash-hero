import { fetcher } from "@/config/fetcher";
import type { TQuery } from "@/lib/types/common";

export async function fetchTransactions(params: TQuery) {
  return await fetcher({ method: "GET", path: "/api/transactions", params });
}

export async function fetchTransaction(id: string) {
  return await fetcher({ method: "GET", path: `/api/transactions/${id}` });
}

export async function fetchTransactionsStats(params: TQuery) {
  return await fetcher({
    method: "GET",
    path: "/api/transactions/statistics",
    params,
  });
}
