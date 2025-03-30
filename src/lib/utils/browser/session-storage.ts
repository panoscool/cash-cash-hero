import { isBrowser } from "./browser-support";

export const sessionSet = <T>(key: string, value: T): void => {
  if (value !== undefined) {
    sessionStorage.setItem(key, JSON.stringify(value));
  } else {
    sessionStorage.removeItem(key);
  }
};

export const sessionGet = <T>(key: string, defaultValue?: T): T => {
  if (!isBrowser) return defaultValue ?? (null as T);

  const value = sessionStorage.getItem(key);

  if (value) {
    try {
      return JSON.parse(value);
    } catch {
      // If parsing fails, return the raw value
      return value as unknown as T;
    }
  }

  return defaultValue ?? (null as T);
};

export const sessionRemoveWithPrefix = (prefix: string): void => {
  Object.keys(sessionStorage).forEach((key) => {
    if (key.startsWith(prefix)) sessionStorage.removeItem(key);
  });
};
