export type TBudget = {
  id: string;
  group_id: string;
  period: string; // YYYY-MM
  amount: number;
  created_at: string;
  updated_at?: string;
};
