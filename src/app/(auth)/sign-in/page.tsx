import SignIn from "@/components/auth/sign-in";
import Loading from "@/components/loading";
import { Suspense } from "react";

export default function LoginPage() {
  return (
    <Suspense fallback={<Loading loading />}>
      <SignIn />
    </Suspense>
  );
}
