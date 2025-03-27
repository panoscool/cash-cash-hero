import { TQuery } from "@/lib/types/common";
import { stringifyQuery } from "@/lib/utils/query-params";

type FetchError = Error & { info?: unknown; status?: number };

export const fetcher = async (url: string, options?: RequestInit) => {
  const res = await fetch(url, options);

  // If the status code is not in the range 200-299,
  // we still try to parse and throw it.
  if (!res.ok) {
    const error: FetchError = new Error("Fetch bad response");
    // Attach extra info to the error object.
    error.info = await res.json();
    error.status = res.status;
    throw error;
  }

  return res.json();
};

export const headersObj = (args: Record<string, string | undefined>): HeadersInit => {
  const headers = new Headers();

  Object.entries(args).forEach(([key, value]) => {
    if (value) {
      headers.append(key, value);
    }
  });

  return headers;
};

export const withParams = (endpoint: string, query: TQuery): string => {
  return `${endpoint}?${stringifyQuery(query)}`;
};

// https://www.youtube.com/watch?v=xyQSRy0XsPM

// export const fetcher = (...args: [input: RequestInfo, init?: RequestInit]) =>
//   fetch(...args).then((res) => res.json());
