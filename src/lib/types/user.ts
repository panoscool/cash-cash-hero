export type UserAccount = {
  provider: string;
  provider_account_id: string;
  user_id: string;
  picture?: string;
};

export type FullUser = {
  id: string;
  name: string;
  email: string;
  picture: string | null;
  role: string;
  needs_pwd: boolean;
  created_at: string;
};
