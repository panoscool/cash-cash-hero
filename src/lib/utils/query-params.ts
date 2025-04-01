import queryString, { type ParsedQuery } from "query-string";

export function stringifyQuery(query: Record<string, string | string[] | number | number[]>) {
  return queryString.stringify(query);
}

export function parseQuery<T = ParsedQuery<string | boolean>>(query: URLSearchParams): T {
  return queryString.parse(query.toString(), {
    arrayFormat: "comma",
    parseBooleans: true,
  }) as T;
}

export function parseFormQuery(query: ParsedQuery<string | boolean>) {
  const form = query.form as string | undefined;
  if (!form) return { fm: null, id: null };

  const sepIndex = form.indexOf("-");
  if (sepIndex === -1) return { fm: form, id: null };

  const fm = form.slice(0, sepIndex);
  const id = form.slice(sepIndex + 1);

  return { fm, id };
}
