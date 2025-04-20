import { sendOtpEmail } from "@/server/services/mail";
import { deleteOTP, createOTP, getOTP, getTTL, validateOTP } from "./core/otp";

type OtpResult =
  | { ok: true }
  | {
      ok: false;
      reason: "rate_limited" | "otp_sent" | "invalid_otp";
      message: string;
      expiresIn: number;
    };

export async function verifyOrSendOtp(email: string, otp?: string): Promise<OtpResult> {
  // If no OTP provided: generate or rate-limit
  if (!otp) {
    const existingOtp = await getOTP(email);

    if (existingOtp) {
      const ttl = await getTTL(email);

      return {
        ok: false,
        reason: "rate_limited",
        message: "OTP already sent. Please wait before requesting another.",
        expiresIn: ttl > 0 ? ttl : 0,
      };
    }

    const newOtp = await createOTP(email);
    await sendOtpEmail(email, newOtp);
    console.log(`OTP sent to ${email}: ${newOtp}`); // TODO: remove in production

    const ttl = await getTTL(email);
    return {
      ok: false,
      reason: "otp_sent",
      message: "OTP sent to your email",
      expiresIn: ttl > 0 ? ttl : 0,
    };
  }

  // OTP provided: validate
  const isValid = await validateOTP(email, Number(otp));
  if (!isValid) {
    return {
      ok: false,
      reason: "invalid_otp",
      message: "Invalid or expired OTP",
      expiresIn: 0,
    };
  }

  await deleteOTP(email);

  return { ok: true };
}
