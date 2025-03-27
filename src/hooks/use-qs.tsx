import { TQuery } from "@/lib/types/common";
import { parseQuery } from "@/lib/utils/query-params";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";

type TQueryValue = string | number | boolean | Date | null | undefined | false;
type TQueryParams = Record<string, TQueryValue | TQueryValue[]>;

export function useQs(): { qs: (obj: TQueryParams) => string; query: TQuery } {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const query: TQuery = useMemo(() => parseQuery(searchParams), [searchParams]);

  const qs = useCallback(
    (obj: TQueryParams) => {
      const params = new URLSearchParams(searchParams);

      Object.entries(obj).forEach(([key, value]) => {
        params.delete(key); // Clear existing entries before setting new ones

        if (Array.isArray(value)) {
          value.forEach((v) => v && params.append(key, v.toString()));
        } else if (value) {
          params.set(key, value.toString());
        } else {
          params.delete(key);
        }
      });

      return `${pathname}?${params.toString()}`;
    },
    [searchParams, pathname]
  );

  return { qs, query };
}
