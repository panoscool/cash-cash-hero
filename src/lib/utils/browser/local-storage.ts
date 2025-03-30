import { isBrowser } from "./browser-support";

export const localSet = <T>(key: string, value: T): void => {
  if (value !== undefined) {
    localStorage.setItem(key, JSON.stringify(value));
  } else {
    localStorage.removeItem(key);
  }
};

export const localGet = <T>(key: string, defaultValue?: T): T => {
  if (!isBrowser) return defaultValue ?? (null as T);

  const value = localStorage.getItem(key);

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

export const localRemoveWithPrefix = (prefix: string): void => {
  Object.keys(localStorage).forEach((key) => {
    if (key.startsWith(prefix)) localStorage.removeItem(key);
  });
};
