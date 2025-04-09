import { redisClient } from "@/config/redis";
import { generateResetToken, hashSha256 } from "./crypto-utils";
import { z } from "zod";

// 15 minutes expiration
const RESET_TOKEN_TTL = 60 * 15;

const resetTokenSchema = z.object({
  id: z.string().uuid().or(z.string().length(24)), // Mongo _id
  email: z.string().email(),
});

export type ResetTokenData = z.infer<typeof resetTokenSchema>;

export async function createPasswordResetToken(data: ResetTokenData) {
  const token = generateResetToken(32);

  // Store hashed token in Redis for security
  const hashedToken = hashSha256(token);
  await redisClient.set(`reset:${hashedToken}`, resetTokenSchema.parse(data), {
    ex: RESET_TOKEN_TTL,
  });

  return token; // Return raw token to send in email
}

export async function validatePasswordResetToken(token: string): Promise<ResetTokenData | null> {
  const hashedToken = hashSha256(token);
  const rawData = await redisClient.get(`reset:${hashedToken}`);

  const { success, data } = resetTokenSchema.safeParse(rawData);

  return success ? data : null;
}

export async function invalidateResetToken(token: string) {
  const hashedToken = hashSha256(token);
  await redisClient.del(`reset:${hashedToken}`);
}
