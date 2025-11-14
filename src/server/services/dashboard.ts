import "server-only";

import type { TDateRange, TPeriod } from "@/lib/types/common";
import type {
  TAmountAndCount,
  TAmountAverageAndCount,
  TAmountCategory,
  TAmountPerGroup,
  TSplitAnalysis,
} from "@/lib/types/dashboard";
import { getDateRanges } from "@/lib/utils/date";
import * as Repository from "../repository/dashboard";

export async function getTotalAmountPerCategory(
  groupId: string,
  date: TDateRange,
): Promise<TAmountCategory[]> {
  try {
    const { start, end } = getDateRanges(date);

    const data = await Repository.getTotalAmountPerCategory(groupId, {
      from: start,
      to: end,
    });

    return data;
  } catch (error) {
    console.error("getUsersTotalExpenses", error);
    throw error;
  }
}

export async function getTransactionCountsPerPeriod(
  groupId: string,
  date: TDateRange,
  period: TPeriod,
): Promise<TAmountAndCount[]> {
  try {
    const { start, end } = getDateRanges(date);

    let data = [];

    switch (period) {
      case "day":
      case "month":
      case "year":
        data = await Repository.getTransactionsAmountAndCount(
          groupId,
          { from: start, to: end },
          period,
        );
        break;
      case "week":
        data = await Repository.getTransactionsAmountAndCountWeek(groupId, {
          from: start,
          to: end,
        });
        break;
      case "quarter":
        data = await Repository.getTransactionsAmountAndCountQuarter(groupId, {
          from: start,
          to: end,
        });
        break;
      default:
        data = [];
        break;
    }

    return data;
  } catch (error) {
    console.error("getUsersTotalExpenses", error);
    throw error;
  }
}

export async function getTransactionsAverage(
  groupId: string,
  date: TDateRange,
  period: TPeriod,
): Promise<TAmountAverageAndCount[]> {
  try {
    const { start, end } = getDateRanges(date);

    let data = [];

    switch (period) {
      case "day":
      case "month":
      case "year":
        data = await Repository.getTransactionsAverage(
          groupId,
          { from: start, to: end },
          period,
        );
        break;
      case "week":
        data = await Repository.getTransactionsAverageWeek(groupId, {
          from: start,
          to: end,
        });
        break;
      case "quarter":
        data = await Repository.getTransactionsAverageQuarter(groupId, {
          from: start,
          to: end,
        });
        break;
      default:
        data = [];
        break;
    }

    return data;
  } catch (error) {
    console.error("getUsersTotalExpenses", error);
    throw error;
  }
}

export async function getExpensesSplitAnalysis(
  groupId: string,
  date: TDateRange,
): Promise<TSplitAnalysis[]> {
  try {
    const { start, end } = getDateRanges(date);

    const data = await Repository.getExpensesSplitAnalysis(groupId, {
      from: start,
      to: end,
    });

    return data.map((item) => ({
      ...item,
      user_id: item.user_id,
    }));
  } catch (error) {
    console.error("getUsersTotalExpenses", error);
    throw error;
  }
}

export async function getTransactionsForGroups(
  userId: string,
  date: TDateRange,
  period: TPeriod,
): Promise<TAmountPerGroup[]> {
  try {
    const { start, end } = getDateRanges(date);

    let data = [];

    switch (period) {
      case "day":
      case "month":
      case "year":
        data = await Repository.getTransactionsForGroups(
          userId,
          { from: start, to: end },
          period,
        );
        break;
      case "week":
        data = await Repository.getTransactionsForGroupsWeek(userId, {
          from: start,
          to: end,
        });
        break;
      case "quarter":
        data = await Repository.getTransactionsForGroupsQuarter(userId, {
          from: start,
          to: end,
        });
        break;
      default:
        data = [];
        break;
    }

    return data;
  } catch (error) {
    console.error("getUsersTotalExpenses", error);
    throw error;
  }
}

export async function getTotalsPerUserAndGroup(
  userId: string,
  groupId: string,
  date: TDateRange,
): Promise<{ balance: number; incomes: number; expenses: number }[]> {
  try {
    const { start, end } = getDateRanges(date);

    const data = await Repository.getTotalsPerUserAndGroup(userId, groupId, {
      from: start,
      to: end,
    });

    return data;
  } catch (error) {
    console.error("getUsersTotalExpenses", error);
    throw error;
  }
}
