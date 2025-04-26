import "server-only";

import { TransactionSchemaType } from "@/lib/schema/transaction";
import { EntryType, TQuery, TWithUserId } from "@/lib/types/common";
import { getMonthStartEnd } from "@/lib/utils/date";
import { forbiddenError, notFoundError } from "@/lib/utils/errors/type-error";
import { mapTransactionForResponse } from "@/lib/utils/transaction";
import { hasAccess } from "@/lib/utils/user";
import * as CategoryServices from "@/server/services/category";
import * as GroupServices from "@/server/services/group";
import * as SettlementService from "@/server/services/settlement";
import * as UserService from "@/server/services/user";
import * as Repository from "../repository/transaction";
import { TExpense } from "@/lib/types/transaction";
import dayjs from "dayjs";

export async function createTransaction(userId: string, data: TWithUserId<TransactionSchemaType>) {
  const group = await GroupServices.getGroup(userId, data.group_id);
  const isGroupShared = group.type === "shared";
  const isExpense = data.type === "expense";

  const payload = {
    ...data,
    user_id: data?.user_id || userId,
    created_by: userId,
    ...(isExpense &&
      isGroupShared && {
        expense_split: data.expense_split,
      }),
  };

  await Repository.create(payload);

  // Create settlement if group is shared and transaction is an expense
  const expenses = await getExpensesByGroupIdAndPeriod(group.id, data.date);
  await SettlementService.syncSettlementMembers(
    group.id,
    dayjs(data.date).format("YYYY-MM"),
    expenses as unknown as TExpense[]
  );
}

export async function updateTransaction(
  userId: string,
  id: string,
  data: TWithUserId<TransactionSchemaType>
) {
  const transaction = await Repository.getById(id);

  if (!transaction) {
    throw notFoundError("Transaction not found");
  }
  const users = data.expense_split?.map((item) => item.user_id) || [];
  if (!hasAccess(userId, [...users, transaction.user_id])) {
    throw forbiddenError("You are not allowed to update this transaction");
  }

  const group = await GroupServices.getGroup(userId, data.group_id);
  const isGroupShared = group.type === "shared";
  const isExpense = data.type === "expense";

  const payload = {
    ...data,
    user_id: data?.user_id || userId,
    updated_by: userId,
    ...(isExpense &&
      isGroupShared && {
        expense_split: data.expense_split,
      }),
  };

  await Repository.updateById(id, payload);

  // Update settlement if group is shared and transaction is an expense
  const expenses = await getExpensesByGroupIdAndPeriod(group.id, data.date);
  await SettlementService.syncSettlementMembers(
    group.id,
    dayjs(data.date).format("YYYY-MM"),
    expenses as unknown as TExpense[]
  );
}

export async function deleteTransaction(userId: string, id: string) {
  const transaction = await Repository.getById(id);

  if (!transaction) {
    throw notFoundError("Transaction not found");
  }
  const users = transaction.expense_split?.map((item) => item.user_id) || [];
  if (!hasAccess(userId, [...users, transaction.user_id])) {
    throw forbiddenError("You are not allowed to delete this transaction");
  }

  await Repository.deleteById(id);

  // Update settlement if group is shared and transaction is an expense
  const expenses = await getExpensesByGroupIdAndPeriod(transaction.group_id, transaction.date);
  await SettlementService.syncSettlementMembers(
    transaction.group_id,
    dayjs(transaction.date).format("YYYY-MM"),
    expenses as unknown as TExpense[]
  );
}

export async function getTransaction(userId: string, id: string) {
  const transaction = await Repository.getById(id);

  if (!transaction) {
    throw notFoundError("Transaction not found");
  }
  const users = transaction.expense_split?.map((item) => item.user_id) || [];

  if (!hasAccess(userId, [...users, transaction.user_id])) {
    throw forbiddenError("You are not allowed to access this transaction");
  }

  return mapTransactionForResponse(transaction);
}

export async function getTransactions(userId: string, groupId: string) {
  const transactions = await Repository.getAllByGroupId(groupId);

  return transactions.map(mapTransactionForResponse);
}

export async function getTransactionsGrouped(userId: string, groupId: string, params?: TQuery) {
  const { member, category, type, period } = params ?? {};

  const { from, to } = getMonthStartEnd(period);

  const foundGroup = await GroupServices.getGroup(userId, groupId);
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
    return {
      ...rest,
      currency: foundGroup.currency,
      transactions: transactions.map(mapTransactionForResponse),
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
  params: { type: EntryType; period?: string }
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

export async function getExpensesByGroupIdAndPeriod(groupId: string, period: string) {
  return await Repository.getExpensesByGroupIdAndPeriod(groupId, period);
}
