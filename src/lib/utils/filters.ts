import { TPeriod } from "../types/common";
import { DEFAULT_FROM, DEFAULT_PERIOD, DEFAULT_TO, PERIODS } from "./date";

export const adjustCurrentPeriod = (
  currentPeriod: TPeriod,
  availablePeriods: TPeriod[]
): TPeriod => {
  if (availablePeriods.includes(currentPeriod)) return currentPeriod;

  for (let i = PERIODS.length - 1; i >= 0; i--) {
    if (availablePeriods.includes(PERIODS[i])) {
      return PERIODS[i];
    }
  }

  return availablePeriods[availablePeriods.length - 1];
};

export function getFiltersWithDefaults(values: Record<string, string>) {
  const { group_id, from, to, period } = values;

  return {
    group_id: group_id || "",
    from: from || DEFAULT_FROM,
    to: to || DEFAULT_TO,
    period: (period || DEFAULT_PERIOD) as TPeriod,
  };
}
