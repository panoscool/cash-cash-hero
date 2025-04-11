import "server-only";

import { TransactionSchemaType } from "@/lib/schema/transaction";
import { TQuery, TWithUserId } from "@/lib/types/common";
import { EGroupType } from "@/lib/types/group";
import { ETransactionType } from "@/lib/types/transaction";
import { getMonthStartEnd } from "@/lib/utils/date";
import { forbiddenError, notFoundError } from "@/lib/utils/errors/type-error";
import { mapCategoryForResponse } from "@/lib/utils/mappers/category";
import {
  mapCategoryIconToTransaction,
  mapTransactionForResponse,
} from "@/lib/utils/mappers/transaction";
import * as CategoryServices from "@/server/services/category";
import * as GroupServices from "@/server/services/group";
import * as SettlementService from "@/server/services/settlement";
import * as UserService from "@/server/services/user";
import dayjs from "dayjs";
import * as Repository from "../repository/transaction";
import { hasAccess } from "@/lib/utils/has-access";

export async function createTransaction(userId: string, data: TWithUserId<TransactionSchemaType>) {
  await Repository.create({
    ...data,
    expense_split: data.type === ETransactionType.Expense ? data.expense_split : null,
  });

  const group = await GroupServices.getGroup(data.group_id);

  if (data.type === ETransactionType.Expense && group?.type === EGroupType.Shared) {
    const existingSettlement = await SettlementService.getSettlement(
      data.group_id,
      dayjs(data.date).format("YYYY"),
      dayjs(data.date).format("YYYY-MM")
    );

    if (!existingSettlement) {
      await SettlementService.createSettlement({
        group_id: data.group_id,
        year: dayjs(data.date).format("YYYY"),
        periods: [{ period: dayjs(data.date).format("YYYY-MM"), is_settled: false }],
        created_by: userId,
      });
    }
  }
}

export async function updateTransaction(
  userId: string,
  id: string,
  data: TWithUserId<TransactionSchemaType>
) {
  const foundTransaction = await Repository.getById(id);

  if (!foundTransaction) {
    throw notFoundError("Transaction not found");
  }

  if (!hasAccess(userId, foundTransaction.user_id)) {
    throw forbiddenError("You are not allowed to update this transaction");
  }

  return await Repository.updateById(id, data);
}

export async function deleteTransaction(userId: string, id: string) {
  const foundTransaction = await Repository.getById(id);

  if (!foundTransaction) {
    throw notFoundError("Transaction not found");
  }

  if (!hasAccess(userId, foundTransaction.user_id)) {
    throw forbiddenError("You are not allowed to delete this transaction");
  }

  return await Repository.removeById(id);
}

export async function getTransaction(id: string) {
  const data = await Repository.getById(id);

  if (!data) return null;

  return mapTransactionForResponse(data);
}

export async function getTransactions(userId: string, groupId: string) {
  const categories = await CategoryServices.getCategories(userId, "all");
  const data = await Repository.getAllByGroupId(groupId);

  return mapCategoryIconToTransaction(
    data.map(mapTransactionForResponse),
    categories.map(mapCategoryForResponse)
  );
}

export async function getTransactionsGrouped(groupId: string, userId: string, params?: TQuery) {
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
      foundCategories.map(mapCategoryForResponse)
    );

    return {
      ...rest,
      currency: foundGroup.currency,
      transactions: mapped,
    };
  });
}

export async function getTotalAmountPerDayAndPeriod(groupId: string, period?: string) {
  const { from, to } = getMonthStartEnd(period);

  return await Repository.getTotalAmountPerDayAndPeriod(groupId, {
    from,
    to,
  });
}

export async function getTotalAmountPerCategoryAndPeriod(
  groupId: string,
  params: { type: ETransactionType; period?: string }
) {
  const { from, to } = getMonthStartEnd(params.period);

  return await Repository.getTotalAmountPerCategoryAndPeriod(groupId, params.type, {
    from,
    to,
  });
}

export async function getTotalAmountPerTypeAndPeriod(groupId: string, period?: string) {
  const { from, to } = getMonthStartEnd(period);

  return await Repository.getTotalAmountPerTypeAndPeriod(groupId, {
    from,
    to,
  });
}

export async function getTotalAmountPerUserAndPeriod(groupId: string, period?: string) {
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
}
