import queryString, { type ParsedQuery } from "query-string";

export function stringifyQuery(query: Record<string, string | string[] | number | number[]>) {
  return queryString.stringify(query);
}

export function parseQuery<T = ParsedQuery<string | boolean>>(query: URLSearchParams): T {
  return queryString.parse(query.toString(), {
    parseBooleans: true,
  }) as T;
}

export function parseFormQuery(query: ParsedQuery<string | boolean>) {
  // ?form=transaction-12345
  const form = query.form as string | undefined;
  if (!form) return { fm: null, id: null };

  const sepIndex = form.indexOf("-");
  if (sepIndex === -1) return { fm: form, id: null };

  const fm = form.slice(0, sepIndex);
  const id = form.slice(sepIndex + 1);

  return { fm, id };
}

export const parseSearchParams = (
  searchParams: URLSearchParams
): Record<string, string | string[]> => {
  const result: Record<string, string | string[]> = {};

  for (const [key, value] of searchParams) {
    if (key in result) {
      const existing = result[key];
      if (Array.isArray(existing)) {
        existing.push(value);
      } else {
        result[key] = [existing, value];
      }
    } else {
      result[key] = value;
    }
  }

  return result;
};
