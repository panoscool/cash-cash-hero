import { fetcher, withParams } from "@/config/fetcher";
import { TCategory } from "@/lib/types/category";
import { FloatRateResponse, TQuery } from "@/lib/types/common";
import { TGroup, TGroupExtended } from "@/lib/types/group";
import { TSettlement } from "@/lib/types/settlements";
import { TTransaction, TTransactionGrouped } from "@/lib/types/transaction";
import useSWR, { KeyedMutator } from "swr";

type TReturn<T> = {
  data: T;
  error: unknown;
  isLoading: boolean;
  isValidating: boolean;
  mutate: KeyedMutator<T>;
};

export function useGroups(): TReturn<TGroup[]> {
  const { data, error, isLoading, isValidating, mutate } = useSWR("/api/groups", (url: string) =>
    fetcher(url)
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}

export function useGroup(query: {
  groupId: string | null;
  extended?: boolean;
}): TReturn<TGroupExtended> {
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    query.groupId ? `/api/groups/${query.groupId}?extended=${query.extended}` : null,
    (url: string) => fetcher(url)
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}

export function useCategories(): TReturn<TCategory[]> {
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    "/api/categories",
    (url: string) => fetcher(url)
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
    categoryId ? `/api/categories/${categoryId}` : null,
    (url: string) => fetcher(url)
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
    query.group_id ? withParams("/api/transactions", query) : null,
    (url: string) => fetcher(url)
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}

export function useTransaction(transactionId: string | null): TReturn<TTransaction> {
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    transactionId ? `/api/transactions/${transactionId}` : null,
    (url: string) => fetcher(url)
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}

export function useTransactionsStats<T>(query: TQuery): TReturn<T> {
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    query.group_id ? withParams("/api/transactions/statistics", query) : null,
    (url: string) => fetcher(url)
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}

export function useSettlements(groupId: string | null, period: string): TReturn<TSettlement[]> {
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    groupId ? `/api/groups/${groupId}/settlements?period=${period}` : null,
    (url: string) => fetcher(url)
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}

export function useSettlement<T>(query: {
  groupId: string | null;
  year?: string;
  period?: string;
}): TReturn<T> {
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    query.groupId ? withParams(`/api/groups/${query.groupId}/settlements`, query) : null,
    (url: string) => fetcher(url)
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
  toCurrency?: string
): TReturn<FloatRateResponse[string]> {
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    fromCurrency &&
      toCurrency &&
      withParams("/api/currency-exchange", { fromCurrency, toCurrency }),
    (url: string) => fetcher(url)
  );

  return {
    data: data?.data,
    isLoading,
    isValidating,
    error,
    mutate,
  };
}
