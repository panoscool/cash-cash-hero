type Prev = [never, 0, 1, 2, 3, 4, 5];

type DotPrefix<T extends string, P extends string> = T extends ""
  ? P
  : `${P}.${T}`;

type DotNestedKeys<T, D extends number = 3> = [D] extends [never]
  ? never
  : T extends object
    ? {
        [K in Extract<keyof T, string>]: T[K] extends object
          ? K | DotPrefix<DotNestedKeys<T[K], Prev[D]>, K>
          : K;
      }[Extract<keyof T, string>]
    : "";

type FieldType = "string" | "number";

export interface SearchFieldConfig<T> {
  field: DotNestedKeys<T>;
  type: FieldType;
}

function getNestedValue<T>(obj: T, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, key) => {
    if (typeof acc === "object" && acc !== null && key in acc) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

export function normalizeSearch(search: string): string | null {
  const normalized = search.trim().toLowerCase();
  return normalized.length > 0 ? normalized : null;
}

export function filterBySearch<T>(
  data: T[],
  search: string,
  fields: SearchFieldConfig<T>[],
): T[] {
  const term = normalizeSearch(search);

  if (!term) return data;

  return data.filter((item) =>
    fields.some(({ field, type }) => {
      const value = getNestedValue(item, field);

      if (type === "number" && typeof value === "number") {
        return value.toString().includes(term);
      }

      if (type === "string" && typeof value === "string") {
        return value.toLowerCase().includes(term);
      }

      return false;
    }),
  );
}
