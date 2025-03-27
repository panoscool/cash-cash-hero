import { env } from "@/config/env";
import { sendViaResend } from "@/config/event";

export async function sendVerificationTokenEmail(email: string, token: string) {
  const link = `${env.BASE_URL}/auth/verify?token=${token}`;

  await sendViaResend({
    to: email,
    subject: "Confirm your email",
    html: `
      <h1>Confirm your email address.</h1>
      <p>Click the link below to confirm your email address.</p>
      <a href="${link}">${link}</a>
    `,
  });
}

export async function sendResetPasswordTokenEmail(email: string, token: string) {
  const link = `${env.BASE_URL}/auth/reset?token=${token}`;

  await sendViaResend({
    to: email,
    subject: "Reset your password",
    html: `
      <h1>Reset your password.</h1>
      <p>Click the link below to reset your password.</p>
      <a href="${link}">${link}</a>
    `,
  });
}

export const sendTwoFactorTokenEmail = async (email: string, token: string) => {
  await sendViaResend({
    to: email,
    subject: "2FA Code",
    html: `<p>Your 2FA code: ${token}</p>`,
  });
};

export const sendOtpEmail = async (email: string, otp: string) => {
  await sendViaResend({
    to: email,
    subject: "OTP",
    html: `<p>Your OTP: ${otp}</p>`,
  });
};
