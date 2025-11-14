import { Suspense } from "react";
import SignIn from "@/components/auth/sign-in";
import Loading from "@/components/loading";

export default function LoginPage() {
  return (
    <Suspense fallback={<Loading />}>
      <SignIn />
    </Suspense>
  );
}
