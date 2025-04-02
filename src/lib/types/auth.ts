import { TPreferences } from "./user";

export type TUser = {
  id: string;
  name: string;
  email: string;
  picture: string | null;
  preferences: TPreferences;
};

export type TAccount = {
  provider: string;
  provider_account_id: string;
  user_id: string;
  picture?: string;
};
