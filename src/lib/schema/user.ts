import { z } from "zod";

export const UserSchema = z
  .object({
    name: z.optional(z.string()),
    image: z.optional(z.string().nullable()),
    email: z.optional(z.string().email()),
    password: z.optional(z.string().min(6)),
    newPassword: z.optional(z.string().min(6)),
  })
  .refine(
    (data) => {
      if (data.password && !data.newPassword) {
        return false;
      }

      return true;
    },
    {
      message: "New password is required!",
      path: ["newPassword"],
    }
  )
  .refine(
    (data) => {
      if (data.newPassword && !data.password) {
        return false;
      }

      return true;
    },
    {
      message: "Password is required!",
      path: ["password"],
    }
  );

export const PasswordSchema = z
  .object({
    password: z.string().min(8),
    newPassword: z.string().min(8),
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"],
  })
  .refine((data) => data.password !== data.newPassword, {
    message: "New password must be different from the old password",
    path: ["newPassword"],
  })
  .refine((data) => data.password !== "", {
    message: "Password is required",
    path: ["password"],
  });

export const PreferencesSchema = z.object({
  group: z.string().optional(),
  category: z.string().optional(),
  currency: z.string().optional(),
});

export type UserSchemaType = z.infer<typeof UserSchema>;
export type PreferencesSchemaType = z.infer<typeof PreferencesSchema>;
export type PasswordSchemaType = z.infer<typeof PasswordSchema>;
