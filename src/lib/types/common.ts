export type ThemeMode = "light" | "dark" | "system";

export type TDateRange = {
  from: string;
  to: string;
};

export type TStatus = "idle" | "loading" | "error" | "success";

export type TRequestStatus = {
  status: TStatus;
  message?: string;
};

export enum EVerificationToken {
  EmailVerification = "email-verification",
  PasswordReset = "password-reset",
  TwoFactor = "two-factor",
}

export enum EDialogs {
  Group = "group",
  Category = "category",
  Member = "member",
  Settlement = "settlement",
  Transaction = "transaction",
}

export type TWithUserId<T> = T & { user_id: string };

export type TNotification = {
  message: string;
  options: {
    key: number;
    variant: "success" | "error" | "info" | "warning" | "default";
    autoHideDuration?: number;
  };
};

export type TSnackbar = Omit<TNotification, "options"> & {
  options: Omit<TNotification["options"], "key">;
};

export type TQuery = {
  group_id?: string;
  period?: string;
  member?: string[];
  category?: string[] | string;
  type?: string[] | string;
  from?: string;
  to?: string;
  view?: string;
};

export type TPeriod = "day" | "week" | "month" | "quarter" | "year";

export type TDateFormat = "%Y-%m-%d" | "%Y-%m" | "%Y";
