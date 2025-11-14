import "server-only";

import { cfg, env } from "@/config/env";
import { sendViaResend } from "@/config/event";
import { OtpEmail } from "@/config/templates/otp-email";
import { ResetPasswordEmail } from "@/config/templates/reset-password-email";

export async function sendResetPasswordTokenEmail(
  email: string,
  token: string,
) {
  const link = `${env.NEXT_PUBLIC_BASE_URL}/reset-password?token=${token}`;

  await sendViaResend({
    from: `Cash Cash Hero <${cfg.AUTH_SENDER_EMAIL}>`,
    to: email,
    subject: "Reset your password",
    react: ResetPasswordEmail({ resetUrl: link }),
  });
}

export const sendOtpEmail = async (email: string, otp: string) => {
  await sendViaResend({
    from: `Cash Cash Hero <${cfg.AUTH_SENDER_EMAIL}>`,
    to: email,
    subject: "Verification code (OTP)",
    react: OtpEmail({ code: otp }),
  });
};
