import { TMemberExtended } from "@/lib/types/group";
import { TExpense, TSplitResult, TTransactionGrouped } from "@/lib/types/transaction";
import { mapUserNameToSplits } from "../transaction";
import { TSettlementMember } from "@/lib/types/settlements";

/**
 * Calculate the overall expense split among users.
 * @description
 * A positive number indicates that the user is owed that amount.
 * A negative number indicates that the user owes that amount.
 */
export function calculateExpensesSplit(expenses: TExpense[]): TSplitResult {
  const results: Record<string, number> = {};

  for (const expense of expenses) {
    const { amount, user_id: payerId, expense_split } = expense;

    if (!Array.isArray(expense_split) || expense_split.length === 0) continue;

    // Step 1: Subtract each user's share (they owe this much)
    for (const { user_id, percentage } of expense_split) {
      const share = amount * (percentage / 100);
      results[user_id] = (results[user_id] ?? 0) - share;
    }

    // Step 2: Add the full amount to the payer (they paid this much)
    results[payerId] = (results[payerId] ?? 0) + amount;
  }

  return results;
}

export type Split = {
  user_id: string;
  name: string;
  amount: number;
  picture: string | null;
  last_expense: string;
};

type Params = {
  transactions: TTransactionGrouped[];
  members: TMemberExtended[];
};

type EnrichedReturn = {
  expenses: TExpense[];
  splits: Split[];
};

export function getEnrichedSplits({ transactions, members }: Params): EnrichedReturn {
  const expenses = transactions
    .flatMap((t) => t.transactions)
    .filter((t) => t.type === "expense") as TExpense[];

  const rawSplits = calculateExpensesSplit(expenses);
  const enrichedBase = mapUserNameToSplits(members, rawSplits);

  const lastExpenseMap = new Map<string, TExpense>();
  expenses.forEach((expense) => {
    const existing = lastExpenseMap.get(expense.user_id);
    if (!existing || new Date(expense.date) > new Date(existing.date)) {
      lastExpenseMap.set(expense.user_id, expense);
    }
  });

  return {
    expenses,
    splits: enrichedBase.map((split) => ({
      ...split,
      last_expense: lastExpenseMap.get(split.user_id)?.date ?? "",
    })),
  };
}

export function buildSettlementMembers(
  expenses: TExpense[],
  settledUserIds: string[] = [],
  options?: { unsettle?: boolean }
): TSettlementMember[] {
  const unsettle = options?.unsettle ?? false;
  const splitResult = calculateExpensesSplit(expenses);

  return Object.entries(splitResult)
    .filter(([, amount]) => amount < 0) // Only include users who should pay
    .map(([user_id, amount]) => {
      const settled = settledUserIds.includes(user_id);

      return {
        user_id,
        amount,
        settled: unsettle ? !settled : settled,
      };
    });
}
