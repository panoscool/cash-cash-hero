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

export function getFormAndId(query: ParsedQuery<string | boolean>) {
  const [fm, id] = (query.form as string | undefined)?.split("-") || [];

  return { fm, id };
}
