import type { IBudget } from "@/server/models/budget";
import type { TBudget } from "../types/budget";

export const mapBudgetForResponse = (budget: IBudget): TBudget => ({
  id: budget._id,
  group_id: budget.group_id,
  period: budget.period,
  amount: budget.amount,
  created_at: budget.created_at.toISOString(),
  updated_at: budget.updated_at?.toISOString(),
});
