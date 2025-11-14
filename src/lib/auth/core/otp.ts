import { redisClient } from "@/config/redis";
import { generateSixDigitCode } from "./crypto-utils";

// Ten minutes in seconds
const OTP_EXPIRATION_SECONDS = 600;
// Two minutes in seconds cool down period before sending another OTP
export const OTP_COOLDOWN_SECONDS = 120;

export async function createOTP(email: string) {
  const existingCooldown = await redisClient.get(`otpcooldown:${email}`);

  if (existingCooldown) {
    throw new Error("Please wait before requesting another code");
  }

  const otp = generateSixDigitCode(100_000, 999_999);

  await redisClient.set(`otp:${email}`, otp, { ex: OTP_EXPIRATION_SECONDS });
  await redisClient.set(`otpcooldown:${email}`, "1", {
    ex: OTP_COOLDOWN_SECONDS,
  });

  return otp;
}

export async function validateOTP(email: string, inputOtp: number) {
  const storedOtp = await redisClient.get(`otp:${email}`);
  if (!storedOtp) return false;
  return storedOtp === inputOtp;
}

export async function deleteOTP(email: string) {
  await redisClient.del(`otp:${email}`);
}

export async function getOTP(email: string) {
  return redisClient.get(`otp:${email}`);
}

export async function getTTL(email: string) {
  return redisClient.ttl(`otp:${email}`);
}
