import Layout from "@/components/layout";
import NavigationLoading from "@/components/nav-loading";
import { AppContextProvider } from "@/context/app-context";
import { getCurrentUser } from "@/lib/auth/current-user";
import { redirect } from "next/navigation";

export default async function AppLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentUser({ withFullUser: true, withRedirect: true });

  if (!user) {
    redirect("/sign-in");
  }

  return (
    <AppContextProvider user={user}>
      <NavigationLoading />
      <Layout>{children}</Layout>
    </AppContextProvider>
  );
}
