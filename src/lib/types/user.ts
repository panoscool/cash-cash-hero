export type TPreferences = {
  group: string | undefined;
  category: string | undefined;
  currency: string | undefined;
};

export type TUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  preferences: TPreferences;
};
