import dayjs from "dayjs";
import type { TDateFormat, TDateRange, TPeriod } from "../types/common";

const ranges: Record<TPeriod, number> = {
  day: 1,
  week: 7,
  month: 30,
  quarter: 90,
  year: 365,
};

const thresholds: Partial<Record<TPeriod, number>> = {
  day: 60, // max ~2 months
  week: 180, // max ~6 months
  month: 1095, // max ~3 years
  quarter: 3650, // max ~10 years
  // year: ∞ — always allowed
};

export const DATE_FORMAT = "YYYY-MM-DD";
export const DEFAULT_PERIOD = "day";
export const DEFAULT_FROM = dayjs().startOf("month").format(DATE_FORMAT);
export const DEFAULT_TO = dayjs().endOf("month").format(DATE_FORMAT);

export const PERIODS = ["day", "week", "month", "quarter", "year"] as const;

export const formatDate = (
  date?: string | Date | dayjs.Dayjs | null,
  fmt?: string,
): string => {
  return dayjs(date).format(fmt || DATE_FORMAT);
};

export const getMonthStartEnd = (period?: string) => {
  const from = dayjs(period).startOf("month").format("YYYY-MM-DD");
  const to = dayjs(period).endOf("month").format("YYYY-MM-DD");

  return { from, to };
};

export const getDateRanges = (date?: TDateRange) => {
  const start = date?.from || DEFAULT_FROM;
  const end = date?.to || DEFAULT_TO;

  return { start, end };
};

export const getAvailablePeriods = (from?: string, to?: string): TPeriod[] => {
  const start = dayjs(from).startOf("day");
  const end = dayjs(to).endOf("day");
  const daysInRange = end.diff(start, "days");

  return PERIODS.filter((period) => {
    const min = ranges[period];
    const max = thresholds[period];

    return daysInRange >= min && (max === undefined || daysInRange <= max);
  });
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

/** Convert YYYY-MM-DD to YYYY-MM  */
export const dateToPeriod = (date: string) => {
  return date.slice(0, 7);
};
