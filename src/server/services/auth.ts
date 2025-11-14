import "server-only";

import type { Cookies } from "@/lib/auth/core/cookies";
import { comparePasswords, hashPassword } from "@/lib/auth/core/crypto-utils";
import * as AuthToken from "@/lib/auth/core/reset-token";
import { createUserSession } from "@/lib/auth/core/session/create-remove-session";
import { verifyOrSendOtp } from "@/lib/auth/verify-or-send-otp";
import type { LoginSchemaType, RegisterSchemaType } from "@/lib/schema/auth";
import { badRequestError } from "@/lib/utils/errors/type-error";
import { sendResetPasswordTokenEmail } from "./mail";
import * as UserService from "./user";

export async function signup(data: RegisterSchemaType, cookies: Cookies) {
  const { name, email, password, otp } = data;

  const existingUser = await UserService.getUserByEmail(email);
  if (existingUser) {
    throw badRequestError(
      "Unable to register, check if your email is correct and try again.",
    );
  }

  const otpResult = await verifyOrSendOtp(email, otp);

  if (!otpResult.ok) {
    return {
      error: otpResult.message,
      reason: otpResult.reason,
      expiresIn: otpResult.expiresIn,
    };
  }

  const hashedPassword = await hashPassword(password);
  const user = await UserService.createUser({
    name,
    email,
    password: hashedPassword,
  });

  if (!user) {
    throw badRequestError("Unable to register");
  }

  // non-critical post-setup step
  await UserService.completeUserSetupIfMissing(user._id);

  await createUserSession({ id: user._id, role: user.role }, cookies);
}

export async function signin(data: LoginSchemaType, cookies: Cookies) {
  const { email, password, otp } = data;

  const existingUser = await UserService.getUserByEmail(email);
  if (!existingUser || !existingUser.password) {
    throw badRequestError("Unable to log in, check your email and password");
  }

  const isPasswordValid = await comparePasswords(
    password,
    existingUser.password,
  );

  if (!isPasswordValid) {
    throw badRequestError("Unable to log in, check your email and password");
  }

  const otpResult = await verifyOrSendOtp(email, otp);

  if (!otpResult.ok) {
    return {
      error: otpResult.message,
      reason: otpResult.reason,
      expiresIn: otpResult.expiresIn,
    };
  }

  const { _id, role } = existingUser;
  await UserService.completeUserSetupIfMissing(_id);

  await createUserSession({ id: _id, role }, cookies);
}

export async function forgotPassword(email: string) {
  const existingUser = await UserService.getUserByEmail(email);

  if (!existingUser?.password) return;

  const token = await AuthToken.createPasswordResetToken({
    id: existingUser._id,
    email: existingUser.email,
  });

  await sendResetPasswordTokenEmail(existingUser.email, token);
}

export async function resetPassword(password: string, token: string | null) {
  if (!token) {
    throw badRequestError("Token is required");
  }

  const tokenData = await AuthToken.validatePasswordResetToken(token);

  if (!tokenData) {
    throw badRequestError("Invalid token");
  }

  const existingUser = await UserService.getUserById(tokenData.id);

  if (!existingUser) {
    throw badRequestError("Unable to update password");
  }

  await AuthToken.invalidateResetToken(token);

  const hashedPassword = await hashPassword(password);

  await existingUser.updateOne({
    password: hashedPassword,
  });
}
