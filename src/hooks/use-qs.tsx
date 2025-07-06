import { FILTER_TYPES, PARSE_OPTIONS, STRINGIFY_OPTIONS } from "@/lib/utils/query-params";
import { usePathname, useSearchParams } from "next/navigation";
import qs, { ParseOptions, ParsedQuery } from "query-string";
import { useCallback, useMemo } from "react";

type TQueryValue = string | number | boolean | Date | null | undefined;
type TQueryParams = Record<string, TQueryValue | TQueryValue[]>;
type TReturn<T> = { qs: (obj: TQueryParams) => string; query: T };
type TParsedParams = ParsedQuery<string | number | boolean>;

export function useQs<T extends TParsedParams>(types: ParseOptions["types"] = {}): TReturn<T> {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const query = useMemo(
    () =>
      qs.parse(searchParams?.toString() || "", {
        ...PARSE_OPTIONS,
        types: { ...FILTER_TYPES, ...types },
      }) as T,
    [searchParams, types]
  );

  const buildQs = useCallback(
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

      return `${pathname}?${newQuery}`;
    },
    [query, pathname, types]
  );

  return { qs: buildQs, query };
}
