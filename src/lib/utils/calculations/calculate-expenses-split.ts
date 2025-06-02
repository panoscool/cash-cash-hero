import { TSettlementMember } from "@/lib/types/settlements";
import { TExpense } from "@/lib/types/transaction";
import { round2 } from "../format-number";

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
