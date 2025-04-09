"use server";

import { getOAuthClient } from "@/lib/auth/core/oauth/base";
import { removeUserSession } from "@/lib/auth/core/session/create-remove-session";
import { AUTH_SUCCESS_REDIRECT } from "@/lib/auth/routes";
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
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { forgotPassword, resetPassword, signin, signup } from "../services/auth";
import { handleError } from "@/lib/utils/errors/handle-error";

export const signupAction = async (unsafeData: RegisterSchemaType) => {
  try {
    const { success, data } = RegisterSchema.safeParse(unsafeData);

    if (!success) return { error: "Invalid fields" };

    await signup(data, await cookies());
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }

  redirect(AUTH_SUCCESS_REDIRECT);
};

export const signinAction = async (unsafeData: LoginSchemaType) => {
  try {
    const { success, data } = LoginSchema.safeParse(unsafeData);

    if (!success) return { error: "Invalid fields" };

    const otpResult = await signin(data, await cookies());

    if (otpResult?.reason) {
      const { error, reason, expiresIn } = otpResult;
      if (["rate_limited", "otp_sent", "invalid_otp"].includes(reason)) {
        return { error, reason, expiresIn };
      }
    }
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }

  redirect(AUTH_SUCCESS_REDIRECT);
};

export const forgotPasswordAction = async (values: ForgotPasswordSchemaType) => {
  try {
    const validatedFields = ForgotPasswordSchema.safeParse(values);

    if (!validatedFields.success) {
      return { error: "Invalid email" };
    }

    await forgotPassword(validatedFields.data.email);

    return { success: "Reset email sent" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
};

export const resetPasswordAction = async (
  values: ResetPasswordSchemaType,
  token: string | null
) => {
  try {
    const validatedFields = ResetPasswordSchema.safeParse(values);

    if (!validatedFields.success) {
      return { error: "Invalid email" };
    }

    await resetPassword(validatedFields.data.password, token);
    redirect("/sign-in");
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
