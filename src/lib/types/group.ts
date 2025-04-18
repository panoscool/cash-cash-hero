import { GROUP_TYPES } from "../constants";

export type GroupType = (typeof GROUP_TYPES)[number];

export type TMember = {
  user_id: string;
  expense_split_percentage: number;
};

export type TGroup = {
  id: string;
  user_id: string;
  type: GroupType;
  name: string;
  currency: string;
  description: string | null;
  members: TMember[] | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type TMemberExtended = TMember & { name: string; picture: string; email: string };

export type TGroupExtended = Omit<TGroup, "members"> & {
  members: TMemberExtended[] | null;
};
