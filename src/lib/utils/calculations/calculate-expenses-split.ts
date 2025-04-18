import { TExpense, TSplitResult } from "@/lib/types/transaction";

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
