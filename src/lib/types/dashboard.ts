export type TAmountAverageAndCount = {
  period: string;
  count: number;
  type: string;
  average: number;
};

export type TAmountAndCount = {
  expenses: number;
  incomes: number;
  balance: number;
  date: string;
  counts: {
    expenses: number;
    incomes: number;
  };
};

export type TAmountCategory = {
  category: { name: string; icon: string };
  total_amount: number;
  group_type: string;
  transaction_type: string;
};

export type TAmountPerType = {
  type: string;
  total_amount: number;
};

export type TSplitAnalysis = {
  user_id: string;
  user_name: string;
  total_amount: number;
};

export type TAmountGroup = {
  group_id: string;
  group_name: string;
  expenses: number;
  incomes: number;
  balance: number;
};

export type TAmountPerGroup = {
  period: string;
  groups: TAmountGroup[];
};
