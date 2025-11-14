import type { EntryType } from "./common";
import type { PercentageSplit } from "./settlements";

export type ExpenseSplit = { user_id: string; percentage: number };

export type TTransaction = {
  id: string;
  user_id: string;
  group_id: string;
  type: EntryType;
  category: { name: string; icon: string };
  date: string;
  amount: number;
  currency: string;
  description: string;
  original_amount?: number;
  original_currency?: string;
  exchange_rate?: number;
  expense_split?: ExpenseSplit[];
  created_by: string;
  updated_by?: string;
  created_at: string;
  updated_at: string;
};

export type TTransactionWithIcon = TTransaction & {
  icon: string;
};

export type TTransactionGrouped = {
  date: string;
  incomes: number;
  expenses: number;
  currency: string;
  transactions: TTransactionWithIcon[];
};

export type TTransactionDailyTotal = {
  date: string;
  expenses: number;
  incomes: number;
};

export type TTransactionCategoryTotal = {
  category: { name: string; icon: string };
  total: number;
  type: EntryType;
};

export type TTransactionUserTotal = {
  name: string;
  user_id: string;
  total: number;
};

export type TTransactionTotalPerType = {
  expenses: number;
  incomes: number;
  balance: number;
};

export type TSplitResult = {
  [userId: string]: number;
};

export type TExpense = Omit<TTransaction, "type" | "expense_split"> & {
  type: "expense";
  expense_split: PercentageSplit[];
};
