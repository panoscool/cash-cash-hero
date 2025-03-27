export type TSettlement = {
  group_id: string;
  year: string;
  periods: { period: string; is_settled: boolean }[];
  created_by: string;
  updated_by: string | null;
  created_at: string;
  updated_at: string;
};

export type TSettlementCreate = {
  group_id: string;
  year: string;
  periods: { period: string; is_settled: boolean }[];
  created_by: string;
};

export type TSettlementUpdate = {
  group_id: string;
  year: string;
  period: string;
  is_settled: boolean;
  updated_by: string;
};
