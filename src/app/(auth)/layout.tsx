import Layout from "@/components/auth/layout";
import { getCurrentUser } from "@/lib/auth/current-user";
import { AUTH_SUCCESS_REDIRECT } from "@/lib/auth/routes";
import { redirect } from "next/navigation";

export default async function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentUser();

  if (user) {
    redirect(AUTH_SUCCESS_REDIRECT);
  }

  return <Layout>{children}</Layout>;
}
