import { TMemberExtended } from "./group";
import { TExpense, TTransactionGrouped } from "./transaction";

export type TSettlementMember = {
  user_id: string;
  amount: number;
  settled: boolean;
};

export type TSettlement = {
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
  members: TSettlementMemberExtended[];
};

export type TSettle = {
  userId: string;
  groupId: string;
  period: string;
  settledUserIds: string[];
  unsettle?: boolean;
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
};
