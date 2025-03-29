"use server";

import dbConnect from "@/config/db-connect";
import { comparePasswords, hashPassword } from "@/lib/auth/core/crypto-utils";
import { getOAuthClient } from "@/lib/auth/core/oauth/base";
import {
  createUserSession,
  removeUserSession,
} from "@/lib/auth/core/session/create-remove-session";
import { AUTH_SUCCESS_REDIRECT } from "@/lib/auth/routes";
import { verifyOrSendOtp } from "@/lib/auth/verify-or-send-otp";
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
import { EVerificationToken } from "@/lib/types/common";
import { sendResetPasswordTokenEmail } from "@/server/services/mail";
import { createUser, getUserByEmail } from "@/server/services/user";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const registerAction = async (unsafeData: RegisterSchemaType) => {
  try {
    const { success, data } = RegisterSchema.safeParse(unsafeData);

    if (!success) return { error: "Invalid fields" };

    await dbConnect();

    const { name, email, password, otp } = data;

    const existingUser = await getUserByEmail(email);
    if (existingUser) return { error: "Unable to register" };

    const otpResult = await verifyOrSendOtp(email, otp);

    if (!otpResult.ok) {
      return { error: otpResult.message, reason: otpResult.reason, expiresIn: otpResult.expiresIn };
    }

    const hashedPassword = await hashPassword(password);
    const user = await createUser({ name, email, password: hashedPassword });

    if (!user) return { error: "Unable to register" };

    await createUserSession(
      { id: user?._id?.toString() as string, role: "admin" },
      await cookies()
    );
  } catch (err) {
    console.error(err);
    return { error: "Registration failed" };
  }

  redirect(AUTH_SUCCESS_REDIRECT);
};

export const loginAction = async (unsafeData: LoginSchemaType) => {
  try {
    const { success, data } = LoginSchema.safeParse(unsafeData);

    if (!success) return { error: "Invalid fields" };

    await dbConnect();

    const { email, password, otp } = data;

    const existingUser = await getUserByEmail(email);
    if (!existingUser || !existingUser.password) return { error: "Unable to log in" };

    const isPasswordValid = await comparePasswords(password, existingUser.password);

    if (!isPasswordValid) return { error: "Unable to log in" };

    const otpResult = await verifyOrSendOtp(email, otp);

    if (!otpResult.ok) {
      return { error: otpResult.message, reason: otpResult.reason, expiresIn: otpResult.expiresIn };
    }

    await createUserSession({ id: existingUser.id, role: "admin" }, await cookies());
  } catch (err) {
    console.error(err);
    return { error: "Login failed" };
  }

  redirect(AUTH_SUCCESS_REDIRECT);
};

export const forgotPasswordAction = async (values: ForgotPasswordSchemaType) => {
  try {
    const validatedFields = ForgotPasswordSchema.safeParse(values);

    if (!validatedFields.success) {
      return { error: "Invalid email" };
    }

    await dbConnect();

    const { email } = validatedFields.data;

    const existingUser = await getUserByEmail(email);

    if (!existingUser) {
      return { error: "Email does not exist" };
    }

    // TODO: Implement password reset token
    const passwordResetToken = { token: "123", email: email };

    await sendResetPasswordTokenEmail(passwordResetToken.email, passwordResetToken.token);

    return { success: "Reset email sent" };
  } catch (error) {
    return { error: "Something went wrong", metadata: JSON.stringify(error) };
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

    await dbConnect();

    const { password } = validatedFields.data;

    if (!token) {
      return { error: "Missing token" };
    }

    // TODO: Implement password reset token
    const existingToken = {
      type: EVerificationToken.PasswordReset,
      expires: new Date(),
      email: "",
    };

    if (!existingToken) {
      return { error: "Token does not exist" };
    }

    if (existingToken.type !== EVerificationToken.PasswordReset) {
      return { error: "Invalid token" };
    }

    const hasExpired = new Date(existingToken.expires) < new Date();

    if (hasExpired) {
      return { error: "Token has expired" };
    }

    const existingUser = await getUserByEmail(existingToken.email);

    if (!existingUser) {
      return { error: "Email does not exist" };
    }

    const hashedPassword = await hashPassword(password);

    await existingUser.updateOne({
      password: hashedPassword,
    });

    return { success: "Password updated" };
  } catch (error) {
    return { error: "Something went wrong", metadata: JSON.stringify(error) };
  }
};

export async function logOutAction() {
  await removeUserSession(await cookies());
  redirect("/");
}

export async function oAuthSignIn(provider: OAuthProvider) {
  const oAuthClient = getOAuthClient(provider);
  redirect(oAuthClient.createAuthUrl(await cookies()));
}
