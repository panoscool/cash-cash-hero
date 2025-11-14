import type { KeyedMutator, MutatorOptions, SWRConfiguration } from "swr";
import useSWR, { mutate as mutateSWR } from "swr";
import type { TCategory } from "@/lib/types/category";
import type { EntryType, FloatRateResponse, TQuery } from "@/lib/types/common";
import type { TGroup, TGroupExtended } from "@/lib/types/group";
import type {
  TTransaction,
  TTransactionGrouped,
} from "@/lib/types/transaction";
import { isBrowser } from "@/lib/utils/browser/browser-support";
import { fetchCategories, fetchCategory } from "@/services/category";
import { fetchCurrencyExchange } from "@/services/currency-exchange";
import {
  fetchBudgets,
  fetchGroup,
  fetchGroups,
  fetchSettlements,
} from "@/services/group";
import { fetchStatistics } from "@/services/statistics";
import {
  fetchTransaction,
  fetchTransactions,
  fetchTransactionsStats,
} from "@/services/transaction";

type TReturn<T> = {
  data: T;
  error: unknown;
  isLoading: boolean;
  isValidating: boolean;
  mutate: KeyedMutator<T>;
};

export async function refreshData(
  cacheKeys: string[],
  data?: unknown,
  opts?: MutatorOptions,
) {
  await mutateSWR(
    (keys) =>
      Array.isArray(keys) && keys.some((key) => cacheKeys.includes(key)),
    data,
    opts,
  );
}

export function useGroups(params?: { active?: boolean }): TReturn<TGroup[]> {
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    ["groups", params],
    ([, p]) => fetchGroups({ active: p?.active }),
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}

export function useGroup(
  query: {
    groupId: string | null;
    extended?: boolean;
  },
  cb?: (d: TGroupExtended) => void,
): TReturn<TGroupExtended> {
  const { groupId, extended } = query;

  const { data, error, isLoading, isValidating, mutate } = useSWR(
    groupId ? ["group", groupId, extended] : null,
    ([, id, ext]) => fetchGroup(id, { extended: ext }),
    {
      onSuccess: (d) => cb?.(d.data),
    },
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}

export function useCategories(type?: EntryType): TReturn<TCategory[]> {
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    ["categories", type],
    ([, t]) => fetchCategories({ type: t }),
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}

export function useCategory(categoryId: string | null): TReturn<TCategory> {
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    categoryId ? ["category", categoryId] : null,
    ([, id]) => fetchCategory(id),
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}

export function useTransactions(query: TQuery): TReturn<TTransactionGrouped[]> {
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    query.group_id ? ["transactions", query] : null,
    ([, q]) => fetchTransactions(q),
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}

export function useTransaction(
  transactionId: string | null,
): TReturn<TTransaction> {
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    transactionId ? ["transaction", transactionId] : null,
    ([, id]) => fetchTransaction(id),
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}

export function useTransactionsStats<T>(
  query: TQuery,
  options?: SWRConfiguration,
): TReturn<T> {
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    query.group_id ? ["transactions-statistics", query] : null,
    ([, q]) => fetchTransactionsStats(q),
    { ...options, suspense: isBrowser ? options?.suspense : false },
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}

export function useSettlements<T>(query: {
  groupId: string | null;
  year?: string;
  period?: string;
}): TReturn<T> {
  const { groupId, year, period } = query;

  const { data, error, isLoading, isValidating, mutate } = useSWR(
    groupId ? ["settlement", groupId, period, year] : null,
    ([, id, p, y]) => fetchSettlements(id, { period: p, year: y }),
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}
export function useBudgets<T>(query: {
  groupId: string | null;
  year?: string;
  period?: string;
}): TReturn<T> {
  const { groupId, year, period } = query;

  const { data, error, isLoading, isValidating, mutate } = useSWR(
    groupId ? ["budgets", groupId, year, period] : null,
    ([, id, y, p]) => fetchBudgets(id, { year: y, period: p }),
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}

export function useCurrencyExchange(
  fromCurrency?: string,
  toCurrency?: string,
): TReturn<FloatRateResponse[string]> {
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    fromCurrency && toCurrency
      ? ["currency-exchange", fromCurrency, toCurrency]
      : null,
    ([, from, to]) =>
      fetchCurrencyExchange({ fromCurrency: from, toCurrency: to }),
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}

export function useStatistics(
  query: Record<string, string>,
  options?: SWRConfiguration,
) {
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    ["statistics", query],
    ([, q]) => fetchStatistics(q),
    { ...options, suspense: isBrowser ? options?.suspense : false },
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}
