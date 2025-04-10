"use server";

import { getOAuthClient } from "@/lib/auth/core/oauth/base";
import { removeUserSession } from "@/lib/auth/core/session/create-remove-session";
import {
  ForgotPasswordSchema,
  ForgotPasswordSchemaType,
  LoginSchema,
  LoginSchemaType,
  OAuthProvider,
  RegisterSchema,
  RegisterSchemaType,
  ResetPasswordSchema,
  ResetPasswordSchemaType,
} from "@/lib/schema/auth";
import { handleError } from "@/lib/utils/errors/handle-error";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { forgotPassword, resetPassword, signin, signup } from "../services/auth";

export const signupAction = async (unsafeData: RegisterSchemaType) => {
  try {
    const { success, data } = RegisterSchema.safeParse(unsafeData);

    if (!success) return { error: "Invalid fields" };

    const otpResult = await signup(data, await cookies());

    if (otpResult?.reason) {
      const { error, reason, expiresIn } = otpResult;
      if (["rate_limited", "otp_sent", "invalid_otp"].includes(reason)) {
        return { error, reason, expiresIn };
      }
    }

    return { redirect: "/dashboard" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
};

export const signinAction = async (unsafeData: LoginSchemaType) => {
  try {
    const { success, data } = LoginSchema.safeParse(unsafeData);

    if (!success) return { error: "Invalid fields" };

    const result = await signin(data, await cookies());

    if (result?.reason) {
      const { error, reason, expiresIn } = result;
      if (["rate_limited", "otp_sent", "invalid_otp"].includes(reason)) {
        return { error, reason, expiresIn };
      }
    }

    return { redirect: "/dashboard" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
};

export const forgotPasswordAction = async (unsafeData: ForgotPasswordSchemaType) => {
  try {
    const { success, data } = ForgotPasswordSchema.safeParse(unsafeData);

    if (!success) {
      return { error: "Invalid email" };
    }

    await forgotPassword(data.email);

    return { success: "Reset email sent" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
};

export const resetPasswordAction = async (
  unsafeData: ResetPasswordSchemaType,
  token: string | null
) => {
  try {
    const { success, data } = ResetPasswordSchema.safeParse(unsafeData);

    if (!success) {
      return { error: "Invalid email" };
    }

    await resetPassword(data.password, token);

    return { redirect: "/sign-in" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
};

export async function signoutAction() {
  await removeUserSession(await cookies());
  redirect("/");
}

export async function oAuthSignIn(provider: OAuthProvider) {
  const oAuthClient = getOAuthClient(provider);
  redirect(oAuthClient.createAuthUrl(await cookies()));
}
