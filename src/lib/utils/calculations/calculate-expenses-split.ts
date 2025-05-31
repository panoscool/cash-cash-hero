import { EnrichedReturn, SplitParams, TSettlementMember } from "@/lib/types/settlements";
import { TExpense } from "@/lib/types/transaction";
import { round2 } from "../format-number";
import { mapUserNameToSplits } from "../transaction";

function getUsersByBalanceType(
  balance: Record<string, number>,
  predicate: (val: number) => boolean
) {
  return Object.entries(balance)
    .filter(([, val]) => predicate(val))
    .map(([id, val]) => ({ id, val }));
}

function resolveBalancesToMembers(balance: Record<string, number>): TSettlementMember[] {
  const members: TSettlementMember[] = [];
  const debtors = getUsersByBalanceType(balance, (v) => v < 0);
  const creditors = getUsersByBalanceType(balance, (v) => v > 0);

  let i = 0,
    j = 0;

  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];
    const amount = Math.min(-debtor.val, creditor.val);

    members.push({
      from: debtor.id,
      to: creditor.id,
      amount: round2(amount),
      settled: false,
    });

    debtor.val += amount;
    creditor.val -= amount;

    if (round2(debtor.val) === 0) i++;
    if (round2(creditor.val) === 0) j++;
  }

  return members;
}

/**
 * Calculate the overall expense split among users.
 * @description
 * A positive number indicates that the user is owed that amount.
 * A negative number indicates that the user owes that amount.
 */
export function calculateSettlementMembers(expenses: TExpense[]): TSettlementMember[] {
  const balance: Record<string, number> = {};

  for (const expense of expenses) {
    const { amount, user_id: payerId, expense_split } = expense;

    if (!Array.isArray(expense_split) || expense_split.length === 0) continue;

    for (const { user_id, percentage } of expense_split) {
      const share = amount * (percentage / 100);
      balance[user_id] = round2((balance[user_id] ?? 0) - share);
    }

    balance[payerId] = round2((balance[payerId] ?? 0) + amount);
  }

  return resolveBalancesToMembers(balance);
}

export function buildSettlementMembers(
  expenses: TExpense[],
  settledUserIds: string[] = [],
  options?: { unsettle?: boolean }
): TSettlementMember[] {
  const unsettle = options?.unsettle ?? false;
  const members = calculateSettlementMembers(expenses);

  return members.map((m) => ({
    ...m,
    settled: unsettle ? !settledUserIds.includes(m.from) : settledUserIds.includes(m.from),
  }));
}

function getSplitNetResult(members: TSettlementMember[]): Record<string, number> {
  const result: Record<string, number> = {};

  for (const { from, to, amount } of members) {
    result[from] = round2((result[from] ?? 0) - amount);
    result[to] = round2((result[to] ?? 0) + amount);
  }

  return result;
}

export function getEnrichedSplits({ transactions, members }: SplitParams): EnrichedReturn {
  const expenses = transactions
    .flatMap((t) => t.transactions)
    .filter((t) => t.type === "expense") as TExpense[];

  const rawMembers = calculateSettlementMembers(expenses);
  const netSplit = getSplitNetResult(rawMembers);
  const enrichedBase = mapUserNameToSplits(members, netSplit);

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
    memberIds: enrichedBase.filter((s) => s.amount !== 0).map((s) => s.user_id),
  };
}
