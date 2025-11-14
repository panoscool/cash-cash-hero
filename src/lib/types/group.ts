import type { GROUP_TYPES } from "../../constants";

export type GroupType = (typeof GROUP_TYPES)[number];

export type TMember = {
  user_id: string;
  expense_split_percentage: number | string;
};

export type Features = {
  expenses: boolean;
  incomes: boolean;
  balance: boolean;
  budget: boolean;
};

export type TGroup = {
  id: string;
  user_id: string;
  type: GroupType;
  name: string;
  currency: string;
  description?: string;
  members: TMember[] | null;
  features: Features;
  active: boolean;
  created_at: string;
  updated_at: string;
};

export type TMemberExtended = TMember & {
  name: string;
  picture: string | null;
  email: string;
};

export type TGroupExtended = Omit<TGroup, "members"> & {
  members: TMemberExtended[] | null;
};
