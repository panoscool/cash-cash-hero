import { Suspense } from "react";
import { ResetPassword } from "@/components/auth/reset-password";
import Loading from "@/components/loading";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<Loading />}>
      <ResetPassword />
    </Suspense>
  );
}
