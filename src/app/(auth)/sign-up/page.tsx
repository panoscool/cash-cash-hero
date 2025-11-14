import { Suspense } from "react";
import SignUp from "@/components/auth/sign-up";
import Loading from "@/components/loading";

export default function RegisterPage() {
  return (
    <Suspense fallback={<Loading />}>
      <SignUp />
    </Suspense>
  );
}
