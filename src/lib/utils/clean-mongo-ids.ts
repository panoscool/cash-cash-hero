import { Types } from "mongoose";

type TransformerOptions = {
  transformKey?: (key: string) => string | null; // null = skip
  transformValue?: (key: string, value: unknown) => unknown;
};

export const transformRecursively = <T>(data: T, options: TransformerOptions): T => {
  if (Array.isArray(data)) {
    return data.map((item) => transformRecursively(item, options)) as unknown as T;
  }

  if (data instanceof Date || data instanceof Types.ObjectId) {
    // Don't recurse into Dates or ObjectIds — let transformValue handle them
    return (options.transformValue?.("", data) as T) ?? (data as T);
  }

  if (data && typeof data === "object" && data !== null) {
    const transformed: Record<string, unknown> = {};

    for (const [originalKey, originalValue] of Object.entries(data)) {
      const key = options.transformKey?.(originalKey);
      if (key === null) continue;

      let value = options.transformValue?.(originalKey, originalValue) ?? originalValue;

      if (
        value &&
        typeof value === "object" &&
        !(value instanceof Date) &&
        !(value instanceof Types.ObjectId)
      ) {
        value = transformRecursively(value, options);
      }

      transformed[key ?? originalKey] = value;
    }

    return transformed as T;
  }

  return data;
};

export const cleanMongoIds = <T>(data: T): T => {
  return transformRecursively(data, {
    transformKey: (key) => {
      if (key.startsWith("__v")) return null;
      if (key.startsWith("_id")) return key.replace("_id", "id");
      return key;
    },
    transformValue: (_key, value) => {
      if (value instanceof Types.ObjectId) return value.toString();
      if (value instanceof Date) return value.toISOString();
      return value;
    },
  });
};

export const restoreMongoIds = <T>(data: T): T => {
  return transformRecursively(data, {
    transformKey: (key) => (key === "id" ? "_id" : key),
    transformValue: (key, value) => {
      if (
        typeof value === "string" &&
        (key === "_id" || key.endsWith("_id")) &&
        Types.ObjectId.isValid(value)
      ) {
        return new Types.ObjectId(value);
      }
      return value;
    },
  });
};

export const toClientSafe = <T>(data: T, options?: { stripFields?: string[] }): T => {
  const stripSet = new Set(options?.stripFields ?? []);

  return transformRecursively(data, {
    transformKey: (key) => {
      if (key === "_id") return "id";
      if (key.startsWith("__v") || stripSet.has(key)) return null;
      return key;
    },
    transformValue: (_key, value) => {
      if (value instanceof Types.ObjectId) return value.toString();
      if (value instanceof Date) return value.toISOString();
      return value;
    },
  });
};
