import { ResetPassword } from "@/components/auth/reset-password";
import Loading from "@/components/loading";
import { Suspense } from "react";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<Loading loading />}>
      <ResetPassword />
    </Suspense>
  );
}
