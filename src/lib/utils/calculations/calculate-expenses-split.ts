import { TMemberExtended } from "@/lib/types/group";
import { TExpense, TSplitResult, TTransactionGrouped } from "@/lib/types/transaction";
import { mapUserNameToSplits } from "../transaction";

/**
 * Calculate the overall expense split among users.
 * @description
 * A positive number indicates that the user is owed that amount.
 * A negative number indicates that the user owes that amount.
 */
export function calculateExpensesSplit(expenses: TExpense[]): TSplitResult {
  const results: TSplitResult = {};

  expenses.forEach((expense) => {
    const totalAmount = expense.amount;
    const payerId = expense.user_id;
    const splits = expense.expense_split;

    // Check if there are splits
    if (!Array.isArray(splits)) return; // skip this expense, not all of them

    // Calculate each user's share
    const userShares: { [userId: string]: number } = {};
    splits.forEach((split) => {
      const userId = split.user_id;
      const percentage = split.percentage;
      userShares[userId] = totalAmount * (percentage / 100);
    });

    // Update the overall results for each user
    Object.keys(userShares).forEach((userId) => {
      const share = userShares[userId];
      if (results[userId] === undefined) {
        results[userId] = 0;
      }
      if (userId === payerId) {
        results[userId] -= totalAmount - share;
      } else {
        results[userId] += share;
      }
    });
  });

  // To reverse the sign of the results
  // results[userId] > 0 => user is owed that amount
  // results[userId] < 0 => user owes that amount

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
