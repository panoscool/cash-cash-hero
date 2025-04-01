type FieldType = "string" | "number";

interface SearchFieldConfig<T> {
  field: keyof T;
  type: FieldType;
}

export function filterBySearch<T>(data: T[], search: string, fields: SearchFieldConfig<T>[]): T[] {
  const term = search.trim().toLowerCase();

  if (!term) return data;

  return data.filter((item) =>
    fields.some(({ field, type }) => {
      const value = item[field];

      if (type === "number" && typeof value === "number") {
        return value.toString().includes(term);
      }

      if (type === "string" && typeof value === "string") {
        return value.toLowerCase().includes(term);
      }

      return false;
    })
  );
}
