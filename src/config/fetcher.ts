// --- Types ---

type TMimeTypes =
  | "application/json"
  | "application/xml"
  | "text/plain"
  | "text/html"
  | "application/pdf"
  | "image/png"
  | "image/jpeg"
  | "multipart/form-data"
  | "application/x-www-form-urlencoded";

type THttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH" | "OPTIONS" | "HEAD";

type TMethodsWithBody = "POST" | "PUT" | "PATCH" | "DELETE";
type TMethodsWithoutBody = Exclude<THttpMethod, TMethodsWithBody>;

type TBaseHeaders = {
  Accept?: TMimeTypes;
  "Content-Type"?: TMimeTypes;
  Authorization?: `Bearer ${string}`;
  [key: string]: string | undefined;
};

type TTypedHeaders = HeadersInit & TBaseHeaders;

type TTypedRequestWithBody = {
  method: TMethodsWithBody;
  body: BodyInit | null;
};

type TTypedRequestWithoutBody = {
  method?: TMethodsWithoutBody;
  body?: never;
};

type TRequestOptions = {
  headers?: TTypedHeaders;
  cache?: RequestInit["cache"];
  credentials?: RequestInit["credentials"];
  mode?: RequestInit["mode"];
  signal?: AbortSignal;
} & (TTypedRequestWithBody | TTypedRequestWithoutBody);

type TQueryValue = string | number | boolean | null | undefined | Array<string | number | boolean>;
type TQueryParams = Record<string, TQueryValue>;

// --- Error class ---

export class FetchError extends Error {
  constructor(
    public message: string,
    public status: number,
    public info?: unknown
  ) {
    super(message);
    this.name = "FetchError";
  }
}

// --- Headers builder utility ---

export const createHeaders = (args: TBaseHeaders): Headers => {
  const headers = new Headers();
  Object.entries(args).forEach(([key, value]) => {
    if (value !== undefined) {
      headers.append(key, value);
    }
  });
  return headers;
};

// --- Query params builder ---

export const withParams = (url: string | URL, params: TQueryParams): string => {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;

    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (item !== undefined && item !== null) {
          searchParams.append(key, String(item));
        }
      });
    } else {
      searchParams.append(key, String(value));
    }
  }

  const baseUrl = typeof url === "string" ? url : url.toString();
  const separator = baseUrl.includes("?") ? "&" : "?";

  return `${baseUrl}${searchParams.toString() ? separator + searchParams.toString() : ""}`;
};

// --- Typed fetcher ---

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function fetcher<TResponse = any>(
  url: string | URL,
  options: TRequestOptions = {}
): Promise<TResponse> {
  const response = await fetch(url, options);

  const contentType = response.headers.get("Content-Type");
  let json = null;

  if (contentType?.includes("application/json")) {
    try {
      json = await response.json();
    } catch {
      json = null;
    }
  }

  if (!response.ok) {
    throw new FetchError(json?.error || response.statusText, response.status, json);
  }

  return json as TResponse;
}
