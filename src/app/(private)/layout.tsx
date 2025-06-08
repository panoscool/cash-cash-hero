import Layout from "@/components/layout";
import { AppContextProvider } from "@/context/app-context";
import { getCurrentUser } from "@/lib/auth/current-user";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cash Cash Hero",
  description:
    "Manage income and expenses, monitor your balance, split costs with others, share spending, and keep budgets in check.",
  keywords: ["cash", "hero", "finance management", "expenses", "income", "budget"],
};

export default async function AppLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentUser({ withFullUser: true, withRedirect: true });

  if (!user) {
    redirect("/sign-in");
  }

  return (
    <AppContextProvider user={user}>
      <Layout>{children}</Layout>
    </AppContextProvider>
  );
}
