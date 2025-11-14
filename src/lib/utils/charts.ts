import type { Features } from "../types/group";
import { capitalizeFirstLetter } from "./text-transform";

export function generateSeries<
  T extends Record<K, number>,
  K extends keyof Features,
>(
  transactions: T[],
  features: Features,
  keys: K[],
  hiddenKeys: K[] = [],
): { name: string; data: number[]; hidden?: boolean }[] {
  return keys
    .filter((key) => features?.[key])
    .map((key) => ({
      name: capitalizeFirstLetter(key),
      data: transactions.map((t) => t[key]),
      hidden: hiddenKeys.includes(key),
    }));
}
