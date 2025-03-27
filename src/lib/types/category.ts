import { ETransactionType } from "./transaction";

export type TCategory = {
  id: string;
  user_id: string;
  name: string;
  type: ETransactionType;
  icon: string;
  created_at: string;
  updated_at: string;
};
