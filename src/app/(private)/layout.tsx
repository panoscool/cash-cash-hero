import AuthLayout from "@/components/layout/auth-layout";
import Loading from "@/components/loading";
import { Suspense } from "react";

export default function AppLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <Suspense fallback={<Loading withBackdrop loading />}>
      <AuthLayout>{children}</AuthLayout>
    </Suspense>
  );
}
