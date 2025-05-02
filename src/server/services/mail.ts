import "server-only";

import { env } from "@/config/env";
import { sendViaResend } from "@/config/event";

export async function sendResetPasswordTokenEmail(email: string, token: string) {
  const link = `${env.NEXT_PUBLIC_BASE_URL}/reset-password?token=${token}`;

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

export const sendOtpEmail = async (email: string, otp: string) => {
  await sendViaResend({
    to: email,
    subject: "OTP",
    html: `<p>Your OTP: ${otp}</p>`,
  });
};
