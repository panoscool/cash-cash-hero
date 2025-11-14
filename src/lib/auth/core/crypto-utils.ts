import bcrypt from "bcrypt";
import crypto from "crypto";

const SALT_ROUNDS = 12;

export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password.normalize(), SALT_ROUNDS);
}

// Compare a plain password to a stored hash
export async function comparePasswords(
  password: string,
  hashedPassword: string,
): Promise<boolean> {
  return await bcrypt.compare(password.normalize(), hashedPassword);
}

export function generateHexString(bytes: 64 | 512): string {
  return crypto.randomBytes(bytes).toString("hex").normalize();
}

export function generateSixDigitCode(min: number, max: number): string {
  return crypto.randomInt(min, max).toString();
}

export function hashSha256(data: string): string {
  return crypto.hash("sha256", data, "base64url");
}

export function generateResetToken(bytes: 16 | 24 | 32 = 16): string {
  return crypto.randomBytes(bytes).toString("base64url");
}
