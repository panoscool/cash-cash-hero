import { z } from "zod";

const PASSWORD_MIN_LENGTH = 8;

export const oAuthProviders = ["google"] as const;

export type OAuthProvider = (typeof oAuthProviders)[number];
export type ParsedUser = {
  id: string;
  email: string;
  name: string;
  picture?: string;
};

const passwordField = z.string().min(PASSWORD_MIN_LENGTH, {
  error: "Minimum of 6 characters required",
});

export const ResetPasswordSchema = z
  .object({
    password: passwordField,
    confirmPassword: passwordField,
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    error: "Passwords must match",
  });

export const ForgotPasswordSchema = z.object({
  email: z.email(),
});

export const LoginSchema = z.object({
  email: z.email(),
  password: z.string().min(1, {
    error: "Password is required",
  }),
  otp: z.string().optional(),
});

export const RegisterSchema = z.object({
  email: z.email(),
  password: passwordField,
  name: z.string().min(1, {
    error: "Name is required",
  }),
  otp: z.string().optional(),
});

export type LoginSchemaType = z.infer<typeof LoginSchema>;
export type RegisterSchemaType = z.infer<typeof RegisterSchema>;
export type ForgotPasswordSchemaType = z.infer<typeof ForgotPasswordSchema>;
export type ResetPasswordSchemaType = z.infer<typeof ResetPasswordSchema>;
