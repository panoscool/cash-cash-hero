import Layout from "@/components/layout";
import { AppContextProvider } from "@/context/app-context";
import { updateSession } from "@/lib/auth/core/session/update-session-data";
import { getCurrentUser } from "@/lib/auth/current-user";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: {
    default: "Dashboard | Cash Cash Hero",
    template: "%s | Cash Cash Hero",
  },
  description: "Your personal finance dashboard, transaction groups, and app settings.",
};

export default async function AppLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  await updateSession((await headers()).get("cookie"));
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
