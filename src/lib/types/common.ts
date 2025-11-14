import type { Route } from "next";
import type { ENTRY_TYPES } from "../../constants";

export type LooseAutocomplete<T extends string> =
  | T
  | (string & NonNullable<unknown>);

export type ServerActionResponse = {
  status: LooseAutocomplete<"SUCCESS" | "ERROR">;
  message: string;
  redirect?: Route;
  reason?: LooseAutocomplete<"rate_limited" | "otp_sent" | "invalid_otp">;
  expiresIn?: number;
};

export type EntryType = (typeof ENTRY_TYPES)[number];

export type FloatRateResponse = {
  [key: string]: {
    code: string;
    alphaCode: string;
    numericCode: string;
    name: string;
    rate: number;
    date: Date;
    inverseRate: number;
  };
};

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

export type DialogType =
  | "group"
  | "category"
  | "transaction"
  | "members"
  | "settlements";

export type TWithUserId<T> = T & { user_id: string };

export type TQuery = {
  group_id?: string;
  period?: string;
  member?: string[];
  category?: string[] | string;
  type?: string[] | string;
  from?: string;
  to?: string;
  view?: string;
  extended?: boolean;
};

export type TPeriod = "day" | "week" | "month" | "quarter" | "year";

export type TDateFormat = "%Y-%m-%d" | "%Y-%m" | "%Y";
