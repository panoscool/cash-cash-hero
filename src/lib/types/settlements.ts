import type { TMemberExtended } from "./group";
import type { TExpense, TTransactionGrouped } from "./transaction";

export type SplitStrategy = "percentage" | "fixed_amount";

export type PercentageSplit = { user_id: string; percentage: number };
export type FixedAmountSplit = { user_id: string; fixed_share: number };

export type TSettlementMember = {
  id: string;
  from: string;
  to: string;
  amount: number;
  settled: boolean;
};

export type TSettlement = {
  id: string;
  group_id: string;
  period: string;
  members: TSettlementMember[];
  created_by: string;
  updated_by?: string;
  created_at: string;
  updated_at?: string;
};

export type TSettlementCreate = {
  group_id: string;
  period: string;
  settled: boolean;
  created_by: string;
};

export type TSettlementMemberExtended = {
  user_id: string;
  name: string;
  picture: string | null;
  amount: number;
  settled: boolean;
};

export type TSettlementExtended = Omit<TSettlement, "members"> & {
  members: (TSettlementMember & {
    from_user: { name: string; picture: string | null; email: string };
    to_user: { name: string; picture: string | null; email: string };
  })[];
};

export type TSettle = {
  settlement_id: string;
  member_ids: string[];
  settle: boolean;
};

export type Split = {
  user_id: string;
  name: string;
  amount: number;
  picture: string | null;
  last_expense: string;
};

export type SplitParams = {
  transactions: TTransactionGrouped[];
  members: TMemberExtended[];
};

export type EnrichedReturn = {
  expenses: TExpense[];
  splits: Split[];
  memberIds: string[];
};

export type SettlementWithoutId = Omit<TSettlementMember, "id">;
