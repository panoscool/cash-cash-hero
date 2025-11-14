import type { EntryType } from "./common";

export type TCategory = {
  id: string;
  user_id: string;
  name: string;
  type: EntryType;
  icon: string;
  created_at: string;
  updated_at: string;
};

export type GroupedCategories = {
  [key in EntryType]: TCategory[];
};
