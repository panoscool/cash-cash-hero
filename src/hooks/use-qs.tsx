import type { Route } from "next";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import qs, { type ParsedQuery, type ParseOptions } from "query-string";
import { useCallback, useMemo } from "react";
import {
  FILTER_TYPES,
  PARSE_OPTIONS,
  STRINGIFY_OPTIONS,
} from "@/lib/utils/query-params";

type TQueryValue = string | number | boolean | Date | null | undefined;
type TQueryParams = Record<string, TQueryValue | TQueryValue[]>;
type TParsedParams = ParsedQuery<string | number | boolean>;

type TReturn<T> = {
  query: T;
  url: {
    build: (obj: TQueryParams) => string;
    push: (obj: TQueryParams, options?: { scroll?: boolean }) => void;
    replace: (obj: TQueryParams, options?: { scroll?: boolean }) => void;
  };
};

export function useQS<T extends TParsedParams>(
  types: ParseOptions["types"] = {},
): TReturn<T> {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const query = useMemo(
    () =>
      qs.parse(searchParams?.toString() || "", {
        ...PARSE_OPTIONS,
        types: { ...FILTER_TYPES, ...types },
      }) as T,
    [searchParams, types],
  );

  const buildUrl = useCallback(
    (obj: TQueryParams) => {
      const updatedQuery: TQueryParams = { ...query };

      Object.entries(obj).forEach(([key, value]) => {
        if (value === undefined) {
          updatedQuery[key] = value;
        }

        if (Object.keys(types).includes(key)) {
          const existingValue = updatedQuery[key];

          if (Array.isArray(existingValue)) {
            updatedQuery[key] = Array.isArray(value)
              ? [...new Set(value)]
              : [...new Set([...existingValue, value])];
          } else {
            updatedQuery[key] = Array.isArray(value) ? value : [value];
          }
        } else {
          updatedQuery[key] = value;
        }
      });

      const newQuery = qs.stringify(updatedQuery, { ...STRINGIFY_OPTIONS });

      return `${pathname}?${newQuery}` as Route;
    },
    [query, pathname, types],
  );

  const updateUrl = useCallback(
    (
      obj: TQueryParams,
      options?: { scroll?: boolean },
      method: "push" | "replace" = "push",
    ) => {
      const newPath = buildUrl(obj) as Route;
      router[method](newPath, options);
    },
    [buildUrl, router],
  );

  const push = (obj: TQueryParams, options?: { scroll?: boolean }) =>
    updateUrl(obj, options, "push");

  const replace = (obj: TQueryParams, options?: { scroll?: boolean }) =>
    updateUrl(obj, options, "replace");

  return { url: { build: buildUrl, push, replace }, query };
}
