import { z } from "zod";

/**
 * Accepts a string or string[], returns string[] only if non-empty, otherwise undefined.
 */
export const zOptionalStringArray = () =>
  z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((v): string[] | undefined => {
      const arr = Array.isArray(v) ? v : v ? [v] : [];
      return arr.length > 0 ? arr : undefined;
    });

/**
 * Accepts a string or string[], returns string[] of enums only if non-empty, otherwise undefined.
 */
export const zOptionalEnumArray = <T extends [string, ...string[]]>(
  values: T,
) =>
  z
    .union([z.enum(values), z.array(z.enum(values))])
    .optional()
    .transform((v): T[number][] | undefined => {
      const arr = Array.isArray(v) ? v : v ? [v] : [];
      return arr.length > 0 ? arr : undefined;
    });
