import "server-only";

import crypto from "crypto";
import { EVerificationToken } from "@/lib/types/common";
import * as Repository from "../repository/verification-token";

export async function generateVerificationToken(email: string) {
  const token = crypto.randomUUID();
  const expires = new Date(new Date().getTime() + 3600 * 1000); // 1 hour

  const existingToken = await getVerificationTokenByEmail(email);

  if (existingToken) {
    await Repository.deleteVerificationTokenById(existingToken._id);
  }

  const verificationToken = await Repository.createVerificationToken({
    type: EVerificationToken.EmailVerification,
    email,
    token,
    expires,
  });

  return verificationToken;
}

export async function generatePasswordResetToken(email: string) {
  const token = crypto.randomUUID();
  const expires = new Date(new Date().getTime() + 3600 * 1000); // 1 hour

  const existingToken = await getVerificationTokenByEmail(email);

  if (existingToken) {
    await Repository.deleteVerificationTokenById(existingToken._id);
  }

  const passwordResetToken = await Repository.createVerificationToken({
    type: EVerificationToken.PasswordReset,
    email,
    token,
    expires,
  });

  return passwordResetToken;
}

export const generateTwoFactorToken = async (email: string) => {
  const token = crypto.randomInt(100_000, 1_000_000).toString();
  const expires = new Date(new Date().getTime() + 5 * 60 * 1000); // 5 minutes

  const existingToken = await getVerificationTokenByEmail(email);

  if (existingToken) {
    await Repository.deleteVerificationTokenById(existingToken._id);
  }

  const twoFactorToken = await Repository.createVerificationToken({
    type: EVerificationToken.TwoFactor,
    email,
    token,
    expires,
  });

  return twoFactorToken;
};

export const getVerificationTokenByEmail = async (email: string) => {
  return await Repository.getVerificationTokenByEmail(email);
};

export const getVerificationTokenByToken = async (token: string) => {
  return await Repository.getVerificationTokenByToken(token);
};
