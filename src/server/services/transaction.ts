import "server-only";

import { TransactionSchemaType } from "@/lib/schema/transaction";
import { TCategory } from "@/lib/types/category";
import { TQuery, TWithUserId } from "@/lib/types/common";
import { ETransactionType } from "@/lib/types/transaction";
import { getMonthStartEnd } from "@/lib/utils/date";
import { mapCategoryIconToTransaction, mapTransactionForResponse } from "@/lib/utils/mappers";
import * as CategoryServices from "@/server/services/category";
import * as GroupServices from "@/server/services/group";
import * as UserService from "@/server/services/user";
import * as Repository from "../repository/transaction";

export async function createTransaction(data: TWithUserId<TransactionSchemaType>) {
  try {
    await Repository.create({
      ...data,
      expense_split: data.type === ETransactionType.Expense ? data.expense_split : null,
    });
  } catch (error) {
    console.error("createTransaction", error);
    throw error;
  }
}

export async function updateTransaction(id: string, data: TWithUserId<TransactionSchemaType>) {
  try {
    await Repository.updateById(id, data);
  } catch (error) {
    console.error("updateTransaction", error);
    throw error;
  }
}

export async function deleteTransaction(id: string) {
  try {
    await Repository.removeById(id);
  } catch (error) {
    console.error("deleteTransaction", error);
    throw error;
  }
}

export async function getTransaction(id: string) {
  try {
    const data = await Repository.getById(id);

    if (!data) return null;

    return mapTransactionForResponse(data);
  } catch (error) {
    console.error("getTransaction", error);
    throw error;
  }
}

export async function getTransactions(userId: string, groupId: string) {
  try {
    const categories = (await CategoryServices.getCategories(userId, "all")) as TCategory[];
    const data = await Repository.getAllByGroupId(groupId);

    return mapCategoryIconToTransaction(data.map(mapTransactionForResponse), categories);
  } catch (error) {
    console.error("getTransactions", error);
    throw error;
  }
}

export async function getTransactionsGrouped(groupId: string, userId?: string, params?: TQuery) {
  try {
    const { member, category, type, period } = params ?? {};

    const { from, to } = getMonthStartEnd(period);

    const foundGroup = await GroupServices.getGroup(groupId);
    const foundCategories = await CategoryServices.getCategories(userId);

    if (!foundGroup || !foundCategories) return [];

    const data = await Repository.getGroupedTransactions(groupId, {
      from,
      to,
      member,
      category,
      type,
    });

    return data.map(({ transactions, ...rest }) => {
      const mapped = mapCategoryIconToTransaction(
        transactions.map(mapTransactionForResponse),
        foundCategories
      );

      return {
        ...rest,
        currency: foundGroup.currency,
        transactions: mapped,
      };
    });
  } catch (error) {
    console.error("getTransactionsGrouped", error);
    throw error;
  }
}

export async function getTotalAmountPerDayAndPeriod(groupId: string, period?: string) {
  try {
    const { from, to } = getMonthStartEnd(period);

    return await Repository.getTotalAmountPerDayAndPeriod(groupId, {
      from,
      to,
    });
  } catch (error) {
    console.error("getTotalAmountPerDayAndPeriod", error);
    throw error;
  }
}

export async function getTotalAmountPerCategoryAndPeriod(
  groupId: string,
  params: { type: ETransactionType; period?: string }
) {
  try {
    const { from, to } = getMonthStartEnd(params.period);

    return await Repository.getTotalAmountPerCategoryAndPeriod(groupId, params.type, {
      from,
      to,
    });
  } catch (error) {
    console.error("getCategoriesTotalExpenses", error);
    throw error;
  }
}

export async function getTotalAmountPerTypeAndPeriod(groupId: string, period?: string) {
  try {
    const { from, to } = getMonthStartEnd(period);

    return await Repository.getTotalAmountPerTypeAndPeriod(groupId, {
      from,
      to,
    });
  } catch (error) {
    console.error("getUsersTotalExpenses", error);
    throw error;
  }
}

export async function getTotalAmountPerUserAndPeriod(groupId: string, period?: string) {
  try {
    const { from, to } = getMonthStartEnd(period);

    const transactions = await Repository.getTotalAmountPerUserAndPeriod(groupId, {
      from,
      to,
    });

    const members = transactions.map((item) => item.user_id);

    const users = (await UserService.getUsersByIds(members)) || [];

    const userMap = new Map(users.map((user) => [user.id, user]));

    // map user detail to transaction
    const data = transactions.map((item) => {
      const user = userMap.get(item.user_id.toString());

      return {
        user_id: user?.id || item.user_id,
        name: user?.name || "Unknown",
        total: item.total,
      };
    });

    return data;
  } catch (error) {
    console.error("getUsersTotalExpenses", error);
    throw error;
  }
}
