import { parseQuery } from "@/lib/utils/query-params";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";

export type TQueryValue = string | number | boolean | Date | null | undefined;
export type TQueryParams = Record<string, TQueryValue | TQueryValue[]>;

export function useQs<TParsedQuery = Record<string, unknown>>() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const query = useMemo<TParsedQuery>(() => parseQuery(searchParams), [searchParams]);

  const qs = useCallback(
    (updates: TQueryParams) => {
      const params = new URLSearchParams(searchParams);

      Object.entries(updates).forEach(([key, value]) => {
        params.delete(key);

        if (Array.isArray(value)) {
          value.forEach((v) => {
            if (v !== null && v !== undefined && v !== false) {
              params.append(key, v.toString());
            }
          });
        } else if (value !== null && value !== undefined && value !== false) {
          params.set(key, value.toString());
        }
      });

      const queryStr = params.toString();
      return queryStr ? `${pathname}?${queryStr}` : pathname;
    },
    [pathname, searchParams]
  );

  return { qs, query };
}
