import dayjs from "dayjs";
import { TDateFormat, TDateRange, TPeriod } from "../types/common";

const ranges: Record<TPeriod, number> = {
  day: 1,
  week: 7,
  month: 30,
  quarter: 90,
  year: 365,
};

export const DATE_FORMAT = "YYYY-MM-DD";
export const DEFAULT_PERIOD = "day";
export const DEFAULT_FROM = dayjs().subtract(30, "day").format(DATE_FORMAT);
export const DEFAULT_TO = dayjs().format(DATE_FORMAT);

export const getMonthStartEnd = (period?: string) => {
  const from = dayjs(period).startOf("month").format("YYYY-MM-DD");
  const to = dayjs(period).endOf("month").format("YYYY-MM-DD");

  return { from, to };
};

export const getDateRanges = (date: TDateRange) => {
  const start = date.from || DEFAULT_FROM;
  const end = date.to || DEFAULT_TO;

  return { start, end };
};

export const getAvailablePeriods = (from?: string, to?: string): TPeriod[] => {
  const periods: TPeriod[] = [];

  const start = dayjs(from).startOf("day");
  const end = dayjs(to).endOf("day");
  const daysInRange = end.diff(start, "days");

  Object.entries(ranges).forEach(([period, range]) => {
    if (daysInRange >= range) {
      periods.push(period as TPeriod);
    }
  });

  return periods;
};

export const adjustCurrentPeriod = (
  currentPeriod: TPeriod,
  availablePeriods: TPeriod[]
): TPeriod => {
  const periodOrder = Object.keys(ranges) as TPeriod[];

  if (availablePeriods.includes(currentPeriod)) {
    return currentPeriod;
  }

  // Find the highest available period based on the order defined in periodOrder
  for (let i = periodOrder.length - 1; i >= 0; i--) {
    if (availablePeriods.includes(periodOrder[i])) {
      return periodOrder[i];
    }
  }

  // Fallback: should never reach here if availablePeriods is not empty
  return availablePeriods[availablePeriods.length - 1];
};

export const getDateFormat = (period: TPeriod): TDateFormat => {
  let dateFormat: TDateFormat;

  switch (period) {
    case "day":
      dateFormat = "%Y-%m-%d";
      break;
    case "month":
      dateFormat = "%Y-%m";
      break;
    case "year":
      dateFormat = "%Y";
      break;
    default:
      dateFormat = "%Y-%m";
  }

  return dateFormat;
};
