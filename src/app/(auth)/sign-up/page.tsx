import SignUp from "@/components/auth/sign-up";
import Loading from "@/components/loading";
import { Suspense } from "react";

export default function RegisterPage() {
  return (
    <Suspense fallback={<Loading loading />}>
      <SignUp />
    </Suspense>
  );
}
