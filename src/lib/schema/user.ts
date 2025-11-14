import { z } from "zod";

const PASSWORD_MIN_LENGTH = 8;

export const UserSchema = z.object({
  name: z.optional(z.string()),
  email: z.optional(z.email()),
  picture: z.optional(z.url()).nullable(),
});

export const PasswordSchema = z
  .object({
    password: z
      .string()
      .min(
        PASSWORD_MIN_LENGTH,
        `Password must be at least ${PASSWORD_MIN_LENGTH} characters`,
      )
      .optional(),
    newPassword: z
      .string()
      .min(
        PASSWORD_MIN_LENGTH,
        `New password must be at least ${PASSWORD_MIN_LENGTH} characters`,
      ),
    confirmPassword: z
      .string()
      .min(
        PASSWORD_MIN_LENGTH,
        `Confirm password must be at least ${PASSWORD_MIN_LENGTH} characters`,
      ),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    path: ["confirmPassword"],
    error: "Passwords must match",
  })
  .refine((data) => !data.password || data.password !== data.newPassword, {
    path: ["newPassword"],
    error: "New password must be different from the old password",
  });

export const PreferencesSchema = z.object({
  group: z.string().optional(),
  category: z.string().optional(),
  currency: z.string().optional(),
});

export type UserSchemaType = z.infer<typeof UserSchema>;
export type PreferencesSchemaType = z.infer<typeof PreferencesSchema>;
export type PasswordSchemaType = z.infer<typeof PasswordSchema>;
