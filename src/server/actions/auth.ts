"use server";

import type { Route } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getOAuthClient } from "@/lib/auth/core/oauth/base";
import { removeUserSession } from "@/lib/auth/core/session/create-remove-session";
import {
  ForgotPasswordSchema,
  type ForgotPasswordSchemaType,
  LoginSchema,
  type LoginSchemaType,
  type OAuthProvider,
  RegisterSchema,
  type RegisterSchemaType,
  ResetPasswordSchema,
  type ResetPasswordSchemaType,
} from "@/lib/schema/auth";
import type { ServerActionResponse } from "@/lib/types/common";
import { handleError } from "@/lib/utils/errors/handle-error";
import {
  forgotPassword,
  resetPassword,
  signin,
  signup,
} from "../services/auth";

export const signupAction = async (
  unsafeData: RegisterSchemaType,
): Promise<ServerActionResponse> => {
  try {
    const { success, data } = RegisterSchema.safeParse(unsafeData);

    if (!success) {
      return { status: "ERROR", message: "Invalid fields" };
    }

    const otpResult = await signup(data, await cookies());

    if (otpResult?.reason) {
      const { error, reason, expiresIn } = otpResult;
      if (["rate_limited", "invalid_otp", "otp_sent"].includes(reason)) {
        const status = reason === "otp_sent" ? "SUCCESS" : "ERROR";
        return { status, message: error, reason, expiresIn };
      }
    }

    return {
      status: "SUCCESS",
      message: "Registration successful",
      redirect: "/dashboard",
    };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
};

export const signinAction = async (
  unsafeData: LoginSchemaType,
): Promise<ServerActionResponse> => {
  try {
    const { success, data } = LoginSchema.safeParse(unsafeData);

    if (!success) {
      return { status: "ERROR", message: "Invalid fields" };
    }

    const result = await signin(data, await cookies());

    if (result?.reason) {
      const { error, reason, expiresIn } = result;
      if (["rate_limited", "invalid_otp", "otp_sent"].includes(reason)) {
        const status = reason === "otp_sent" ? "SUCCESS" : "ERROR";
        return { status, message: error, reason, expiresIn };
      }
    }

    return {
      status: "SUCCESS",
      message: "Login successful",
      redirect: "/dashboard",
    };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
};

export const forgotPasswordAction = async (
  unsafeData: ForgotPasswordSchemaType,
): Promise<ServerActionResponse> => {
  try {
    const { success, data } = ForgotPasswordSchema.safeParse(unsafeData);

    if (!success) {
      return { status: "ERROR", message: "Invalid email" };
    }

    await forgotPassword(data.email);

    return { status: "SUCCESS", message: "Reset email sent" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
};

export const resetPasswordAction = async (
  unsafeData: ResetPasswordSchemaType,
  token: string | null,
): Promise<ServerActionResponse> => {
  try {
    const { success, data } = ResetPasswordSchema.safeParse(unsafeData);

    if (!success) {
      return { status: "ERROR", message: "Invalid email" };
    }

    await resetPassword(data.password, token);

    return {
      status: "SUCCESS",
      message: "Password reset successful",
      redirect: "/sign-in",
    };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
};

export async function signoutAction() {
  await removeUserSession(await cookies());
  redirect("/");
}

export async function oAuthSignIn(provider: OAuthProvider) {
  const oAuthClient = getOAuthClient(provider);
  const oAuthRedirect = oAuthClient.createAuthUrl(await cookies()) as Route;
  redirect(oAuthRedirect);
}
