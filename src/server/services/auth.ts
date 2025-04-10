import "server-only";

import { Cookies } from "@/lib/auth/core/cookies";
import { comparePasswords, hashPassword } from "@/lib/auth/core/crypto-utils";
import { createUserSession } from "@/lib/auth/core/session/create-remove-session";
import { verifyOrSendOtp } from "@/lib/auth/verify-or-send-otp";
import { LoginSchemaType, RegisterSchemaType } from "@/lib/schema/auth";
import { toString } from "@/lib/utils/object-transform";
import { sendResetPasswordTokenEmail } from "./mail";
import { createUser, getUserByEmail, getUserById } from "./user";
import {
  createPasswordResetToken,
  invalidateResetToken,
  validatePasswordResetToken,
} from "@/lib/auth/core/reset-token";
import { badRequestError } from "@/lib/utils/errors/type-error";

export async function signup(data: RegisterSchemaType, cookies: Cookies) {
  const { name, email, password, otp } = data;

  const existingUser = await getUserByEmail(email);
  if (existingUser) {
    throw badRequestError("Unable to register, check your email and try again");
  }

  const otpResult = await verifyOrSendOtp(email, otp);

  if (!otpResult.ok) {
    return { error: otpResult.message, reason: otpResult.reason, expiresIn: otpResult.expiresIn };
  }

  const hashedPassword = await hashPassword(password);
  const user = await createUser({ name, email, password: hashedPassword });

  if (!user) {
    throw badRequestError("Unable to register");
  }

  await createUserSession({ id: toString(user._id), role: user.role }, cookies);
}

export async function signin(data: LoginSchemaType, cookies: Cookies) {
  const { email, password, otp } = data;

  const existingUser = await getUserByEmail(email);
  if (!existingUser || !existingUser.password) {
    throw badRequestError("Unable to log in, check your email and password");
  }

  const isPasswordValid = await comparePasswords(password, existingUser.password);

  if (!isPasswordValid) {
    throw badRequestError("Unable to log in, check your email and password");
  }

  const otpResult = await verifyOrSendOtp(email, otp);

  if (!otpResult.ok) {
    return { error: otpResult.message, reason: otpResult.reason, expiresIn: otpResult.expiresIn };
  }

  const { _id, role } = existingUser;

  await createUserSession({ id: toString(_id), role }, cookies);
}

export async function forgotPassword(email: string) {
  const existingUser = await getUserByEmail(email);

  if (!existingUser?.password) return;

  const token = await createPasswordResetToken({
    id: toString(existingUser._id),
    email: existingUser.email,
  });

  await sendResetPasswordTokenEmail(existingUser.email, token);
}

export async function resetPassword(password: string, token: string | null) {
  if (!token) {
    throw badRequestError("Token is required");
  }

  const tokenData = await validatePasswordResetToken(token);

  if (!tokenData) {
    throw badRequestError("Invalid token");
  }

  const existingUser = await getUserById(tokenData.id);

  if (!existingUser) {
    throw badRequestError("Unable to update password");
  }

  await invalidateResetToken(token);

  const hashedPassword = await hashPassword(password);

  await existingUser.updateOne({
    password: hashedPassword,
  });
}
