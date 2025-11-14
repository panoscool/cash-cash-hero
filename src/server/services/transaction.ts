import "server-only";

import type { TransactionSchemaType } from "@/lib/schema/transaction";
import type { TQuery } from "@/lib/types/common";
import { getMonthStartEnd } from "@/lib/utils/date";
import { forbiddenError, notFoundError } from "@/lib/utils/errors/type-error";
import {
  getExpenseMembers,
  mapTransactionForResponse,
} from "@/lib/utils/transaction";
import { hasAccess } from "@/lib/utils/user";
import * as CategoryServices from "@/server/services/category";
import * as GroupServices from "@/server/services/group";
import * as SettlementService from "@/server/services/settlement";
import * as UserService from "@/server/services/user";
import * as Repository from "../repository/transaction";

export async function createTransaction(
  userId: string,
  data: TransactionSchemaType,
) {
  const group = await GroupServices.getGroup(userId, data.group_id);
  const shouldAddSplits = group.type === "shared" && data.type === "expense";
  const payerId = data?.user_id || userId;

  const payload = {
    ...data,
    user_id: payerId,
    created_by: userId,
    ...(shouldAddSplits && {
      expense_split: getExpenseMembers(payerId, data.expense_split),
    }),
  };

  await Repository.create(payload);

  // Create settlement if group is shared and transaction is an expense
  await SettlementService.syncSettlementMembers(group.id, data.date);
}

export async function updateTransaction(
  userId: string,
  id: string,
  data: TransactionSchemaType,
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
  const shouldAddSplits = group.type === "shared" && data.type === "expense";
  const payerId = data?.user_id || userId;

  const payload = {
    ...data,
    user_id: payerId,
    updated_by: userId,
    ...(shouldAddSplits && {
      expense_split: getExpenseMembers(payerId, data.expense_split),
    }),
  };

  await Repository.updateById(id, payload);

  // Update settlement if group is shared and transaction is an expense
  await SettlementService.syncSettlementMembers(group.id, data.date);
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
  await SettlementService.syncSettlementMembers(
    transaction.group_id,
    transaction.date,
  );
}

export async function deleteTransactions(userId: string, groupId: string) {
  const group = await GroupServices.getGroup(userId, groupId);

  if (!group) {
    throw notFoundError("Group not found");
  }
  if (!hasAccess(userId, [group.user_id])) {
    throw forbiddenError("You are not allowed to delete this group");
  }

  await Repository.deleteAllByUserIdAndGroupId(userId, groupId);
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

export async function getTransactionsByUserId(userId: string, groupId: string) {
  const transactions = await Repository.getAllByGroupId(userId, groupId);

  return transactions.map(mapTransactionForResponse);
}

export async function getTransactionsGrouped(
  userId: string,
  groupId: string,
  params?: TQuery,
) {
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

export async function getTotalAmountPerDayAndPeriod(
  groupId: string,
  params?: TQuery,
) {
  const { member, category, type, period } = params ?? {};
  const { from, to } = getMonthStartEnd(period);

  return await Repository.getTotalAmountPerDayAndPeriod(groupId, {
    from,
    to,
    member,
    category,
    type,
  });
}

export async function getTotalAmountPerCategoryAndPeriod(
  groupId: string,
  params?: TQuery,
) {
  const { member, category, type, period } = params ?? {};
  const { from, to } = getMonthStartEnd(period);

  return await Repository.getTotalAmountPerCategoryAndPeriod(groupId, {
    from,
    to,
    member,
    category,
    type,
  });
}

export async function getTotalAmountPerTypeAndPeriod(
  groupId: string,
  params?: TQuery,
) {
  const { member, category, type, period } = params ?? {};
  const { from, to } = getMonthStartEnd(period);

  return await Repository.getTotalAmountPerTypeAndPeriod(groupId, {
    from,
    to,
    member,
    category,
    type,
  });
}

export async function getTotalAmountPerUserAndPeriod(
  groupId: string,
  params?: TQuery,
) {
  const { member, category, type, period } = params ?? {};
  const { from, to } = getMonthStartEnd(period);

  const transactions = await Repository.getTotalAmountPerUserAndPeriod(
    groupId,
    {
      from,
      to,
      member,
      category,
      type,
    },
  );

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

export async function updateCategoryInTransactions(
  userId: string,
  groupId: string,
  oldName: string,
  newData: { name: string; icon?: string },
) {
  const group = await GroupServices.getGroup(userId, groupId);

  if (!group) {
    throw notFoundError("Group not found");
  }
  if (!hasAccess(userId, [group.user_id])) {
    throw forbiddenError(
      "You are not allowed to update this group's transactions",
    );
  }

  await Repository.updateCategoryInTransactions(groupId, oldName, newData);
}
