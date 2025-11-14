import qs, {
  type ParsedQuery,
  type ParseOptions,
  type StringifyOptions,
} from "query-string";

export const STRINGIFY_OPTIONS: StringifyOptions = {
  arrayFormat: "comma",
  skipEmptyString: true,
  skipNull: true,
};

export const PARSE_OPTIONS: ParseOptions = {
  arrayFormat: "comma",
  parseBooleans: true,
  parseNumbers: true,
};

export const FILTER_TYPES: ParseOptions["types"] = {
  type: "string[]",
  category: "string[]",
  member: "string[]",
  group_id: "string",
  period: "string",
  from: "string",
  to: "string",
};

export function stringifyQuery(
  params: Record<string, string | string[] | number | number[]>,
  options?: StringifyOptions,
): string {
  return qs.stringify(params, { ...STRINGIFY_OPTIONS, ...options });
}

export function parseQuery<T = ParsedQuery<string | boolean>>(
  params: URLSearchParams,
  options?: ParseOptions,
): T {
  return qs.parse(params.toString(), {
    ...PARSE_OPTIONS,
    ...options,
    types: { ...FILTER_TYPES, ...options?.types },
  }) as T;
}
