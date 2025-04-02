import { z } from "zod";

const PASSWORD_MIN_LENGTH = 8;

export const oAuthProviders = ["google"] as const;

export type OAuthProvider = (typeof oAuthProviders)[number];
export type ParsedUser = { id: string; email: string; name: string; picture?: string };

export const ResetPasswordSchema = z
  .object({
    password: z.string().min(PASSWORD_MIN_LENGTH, {
      message: "Minimum of 6 characters required",
    }),
    confirmPassword: z.string().min(PASSWORD_MIN_LENGTH, {
      message: "Minimum of 6 characters required",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"],
  });

export const ForgotPasswordSchema = z.object({
  email: z.string().email({
    message: "Email is required",
  }),
});

export const LoginSchema = z.object({
  email: z.string().email({
    message: "Email is required",
  }),
  password: z.string().min(1, {
    message: "Password is required",
  }),
  otp: z.string().optional(),
});

export const RegisterSchema = z.object({
  email: z.string().email({
    message: "Email is required",
  }),
  password: z.string().min(PASSWORD_MIN_LENGTH, {
    message: "Minimum of 8 characters required",
  }),
  name: z.string().min(1, {
    message: "Name is required",
  }),
  otp: z.string().optional(),
});

export type LoginSchemaType = z.infer<typeof LoginSchema>;
export type RegisterSchemaType = z.infer<typeof RegisterSchema>;
export type ForgotPasswordSchemaType = z.infer<typeof ForgotPasswordSchema>;
export type ResetPasswordSchemaType = z.infer<typeof ResetPasswordSchema>;
