import type { TransactionFormType } from "@/lib/schema/transaction";
import type { TMemberExtended } from "@/lib/types/group";
import type {
  TSplitResult,
  TTransaction,
  TTransactionGrouped,
  TTransactionWithIcon,
} from "@/lib/types/transaction";
import type { FullUser } from "@/lib/types/user";
import type { ITransaction } from "@/server/models/transaction";
import type { PercentageSplit } from "../types/settlements";
import {
  filterBySearch,
  normalizeSearch,
  type SearchFieldConfig,
} from "./filter-by-search";

export const mapTransactionToFormValues = (
  transaction: TTransaction,
): TransactionFormType => ({
  user_id: transaction.user_id,
  date: transaction.date,
  group_id: transaction.group_id,
  type: transaction.type,
  category: transaction.category,
  amount: `${transaction.amount}`,
  currency: transaction.currency,
  description: transaction.description,
  original_amount: transaction.original_amount
    ? `${transaction.original_amount}`
    : undefined,
  original_currency: transaction.original_currency,
});

export const mapTransactionForResponse = (
  transaction: ITransaction,
): TTransaction => ({
  id: transaction._id,
  user_id: transaction.user_id,
  group_id: transaction.group_id,
  category: {
    name: transaction.category.name,
    icon: transaction.category.icon,
  },
  type: transaction.type,
  date: transaction.date,
  amount: transaction.amount,
  currency: transaction.currency,
  description: transaction.description,
  original_amount: transaction.original_amount,
  original_currency: transaction.original_currency,
  exchange_rate: transaction.exchange_rate,
  expense_split: transaction.expense_split?.map((split) => ({
    user_id: split.user_id,
    percentage: split.percentage,
  })),
  created_by: transaction.created_by,
  updated_by: transaction.updated_by,
  created_at: transaction.created_at.toISOString(),
  updated_at: transaction.updated_at?.toISOString(),
});

export const mapUserNameToTransaction = (
  transactions: { user_id: string; total: number }[],
  users: FullUser[],
) => {
  const userNames = new Map(users.map((user) => [user.id, user.name]));

  return transactions.map((transaction) => {
    return {
      ...transaction,
      name: userNames.get(transaction.user_id) || "Unknown",
    };
  });
};

export const mapUserNameToSplits = (
  members: TMemberExtended[],
  splits: TSplitResult,
) => {
  const userMap = new Map(members.map((member) => [member.user_id, member]));

  return Object.entries(splits).map(([user_id, amount]) => ({
    user_id,
    name: userMap.get(user_id)?.name || "Unknown",
    email: userMap.get(user_id)?.email || "",
    picture: userMap.get(user_id)?.picture || "",
    amount,
  }));
};

export const getExpenseMembers = (
  payerId: string,
  splits?: PercentageSplit[] | null,
) => {
  const result: PercentageSplit[] = [];

  if (!splits || splits.length === 0) {
    return []; // No split = no participants
  }

  for (const entry of splits) {
    if (entry.percentage > 0 || entry.user_id === payerId) {
      result.push(entry);
    }
  }

  const payerIncluded = result.some((entry) => entry.user_id === payerId);
  if (!payerIncluded) {
    result.push({ user_id: payerId, percentage: 0 });
  }

  return result;
};

export function calculateGroupTotals(transactions: TTransaction[]) {
  return transactions.reduce(
    (acc, trx) => {
      switch (trx.type) {
        case "income":
          acc.incomes += trx.amount;
          break;
        case "expense":
          acc.expenses += trx.amount;
          break;
      }
      return acc;
    },
    { incomes: 0, expenses: 0 },
  );
}

export function filterGroupedTransactions(
  data: TTransactionGrouped[],
  search: string,
  fields: SearchFieldConfig<TTransactionWithIcon>[],
): TTransactionGrouped[] {
  const term = normalizeSearch(search);

  if (!term) return data;

  return data.reduce<TTransactionGrouped[]>((acc, group) => {
    const filtered = filterBySearch(group.transactions, term, fields);

    if (filtered.length > 0) {
      const { incomes, expenses } = calculateGroupTotals(filtered);

      acc.push({
        ...group,
        transactions: filtered,
        incomes,
        expenses,
      });
    }
    return acc;
  }, []);
}
