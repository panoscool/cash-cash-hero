export enum ETransactionType {
  Expense = "expense",
  Income = "income",
}

export type TTransaction = {
  id: string;
  user_id: string;
  group_id: string;
  type: ETransactionType;
  category: { name: string; icon: string };
  date: string;
  amount: number;
  currency: string;
  description: string;
  original_amount?: number;
  original_currency?: string;
  exchange_rate?: number;
  expense_split?: { user_id: string; percentage: number }[];
  created_by: string;
  updated_by?: string;
  created_at: string;
  updated_at: string;
};

export type TTransactionGrouped = {
  date: string;
  incomes: number;
  expenses: number;
  currency: string;
  transactions: (TTransaction & { icon: string })[];
};

export type TTransactionDailyTotal = {
  date: string;
  expenses: number;
  incomes: number;
};

export type TTransactionCategoryTotal = {
  category: { name: string; icon: string };
  total: number;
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
  type: ETransactionType.Expense;
  expense_split: { user_id: string; percentage: number }[];
};
