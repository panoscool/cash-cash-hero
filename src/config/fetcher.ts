/* eslint-disable @typescript-eslint/no-explicit-any */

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

type THttpMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "PATCH"
  | "DELETE"
  | "OPTIONS"
  | "HEAD";
type TMethodsWithBodyRequired = Extract<THttpMethod, "POST" | "PUT" | "PATCH">;
type TMethodsWithBodyOptional = Extract<THttpMethod, "DELETE">;
type TMethodsWithoutBody = Extract<THttpMethod, "GET" | "OPTIONS" | "HEAD">;

type TQueryValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | Array<string | number | boolean>;
type TQueryParams = Record<string, TQueryValue>;

type TBaseHeaders = {
  Accept?: TMimeTypes;
  "Content-Type"?: TMimeTypes;
  Authorization?: `Bearer ${string}`;
  [key: string]: string | undefined;
};

interface IRequestOptionsBase {
  path: string;
  params?: TQueryParams;
  headers?: TBaseHeaders;
  signal?: AbortSignal;
}

// --- Main RequestOptions typing

type TRequestOptions =
  | ({ method: TMethodsWithBodyRequired; body: any } & IRequestOptionsBase)
  | ({ method: TMethodsWithBodyOptional; body?: any } & IRequestOptionsBase)
  | ({ method: TMethodsWithoutBody } & IRequestOptionsBase);

// --- Custom Fetch Error Class

class FetchError extends Error {
  constructor(
    public message: string,
    public status: number,
    public info?: unknown,
  ) {
    super(message);
    this.name = "FetchError";
  }
}

// --- Helpers

const buildUrl = (
  baseUrl: string,
  path: string,
  params?: TQueryParams,
): string => {
  const url = new URL(path, baseUrl);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value === undefined || value === null) return;

      if (Array.isArray(value)) {
        value.forEach((item) => {
          if (item !== undefined && item !== null) {
            url.searchParams.append(key, String(item));
          }
        });
      } else {
        url.searchParams.append(key, String(value));
      }
    });
  }

  return url.toString();
};

const normalizeHeaders = (
  baseHeaders: TBaseHeaders = {},
  requestHeaders: TBaseHeaders = {},
): Headers => {
  const headers = new Headers();

  Object.entries(baseHeaders).forEach(([key, value]) => {
    if (value !== undefined) {
      headers.set(key, value);
    }
  });

  Object.entries(requestHeaders).forEach(([key, value]) => {
    if (value !== undefined) {
      headers.set(key, value);
    }
  });

  return headers;
};

// --- Fetch Client Factory

export const createFetchClient = (
  baseUrl: string,
  defaultHeaders: TBaseHeaders = {},
) => {
  return async function fetchClient<TResponse = any>(
    options: TRequestOptions,
  ): Promise<TResponse> {
    const { method, path, params, headers = {}, signal } = options;

    const url =
      method === "GET" || method === "OPTIONS" || method === "HEAD"
        ? buildUrl(baseUrl, path, params)
        : new URL(path, baseUrl).toString();

    const requestInit: RequestInit = {
      method,
      headers: normalizeHeaders(defaultHeaders, headers),
      signal,
    };

    if ("body" in options && options.body !== undefined) {
      requestInit.body = JSON.stringify(options.body);
    }

    const response = await fetch(url, requestInit);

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
      throw new FetchError(
        json?.error || response.statusText,
        response.status,
        json,
      );
    }

    return json as TResponse;
  };
};

export const fetcher = createFetchClient(process.env.NEXT_PUBLIC_BASE_URL!, {
  "Content-Type": "application/json",
  Accept: "application/json",
});
