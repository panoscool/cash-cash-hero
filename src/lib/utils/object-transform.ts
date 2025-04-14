import { Types } from "mongoose";

export const objectToUpdate = <T>(
  updateData: Partial<T>,
  prefix?: string
): Record<string, unknown> => {
  return Object.entries(updateData).reduce(
    (acc, [key, value]) => {
      if (value === undefined) return acc;
      const newKey = prefix ? `${prefix}.${key}` : key;
      acc[newKey] = value;
      return acc;
    },
    {} as Record<string, unknown>
  );
};

export const toString = (data: unknown): string => {
  if (data === null || data === undefined) return "";
  if (typeof data === "string") return data;
  if (typeof data === "number") return data.toString();
  if (typeof data === "object") {
    if (Array.isArray(data)) return data.map(toString).join(", ");
    if (data instanceof Date) return data.toISOString();
    if (data instanceof Types.ObjectId) return data.toString();
    return JSON.stringify(data);
  }
  return String(data);
};
