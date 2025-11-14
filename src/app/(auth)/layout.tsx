import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Layout from "@/components/auth/layout";
import { getCurrentUser } from "@/lib/auth/current-user";
import { AUTH_SUCCESS_REDIRECT } from "@/lib/auth/routes";

export const metadata: Metadata = {
  title: "Auth | Cash Cash Hero",
  description: "Sign in to your account, register, or reset your password.",
  keywords: [
    "sign in",
    "sign up",
    "login",
    "register",
    "password reset",
    "auth",
    "cash cash hero",
  ],
};

export default async function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentUser();

  if (user) {
    redirect(AUTH_SUCCESS_REDIRECT);
  }

  return <Layout>{children}</Layout>;
}
