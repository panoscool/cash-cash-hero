export type TAmountAverageAndCount = {
  period: string;
  count: number;
  average: number;
};

export type TAmountAndCount = {
  count_expenses: number;
  count_incomes: number;
  total_expenses: number;
  total_incomes: number;
  balance: number;
  date: string;
};

export type TAmountCategory = {
  category: { name: string; icon: string };
  total_amount: number;
  group_type: string;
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
  total_amount: number;
};

export type TAmountPerGroup = {
  period: string;
  groups: TAmountGroup[];
};
