"use client";

// import { loginAction } from "@/server/actions/auth";
import { LoginSchema, LoginSchemaType } from "@/lib/schema/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { InputField } from "@/components/input-field";
import { Header } from "./header";
import { Social } from "./social";

const OAUTH_NOT_LINKED_ERROR = "OAuthAccountNotLinked";

export default function SignIn() {
  const searchParams = useSearchParams();
  const urlAuthError = searchParams.get("error") === OAUTH_NOT_LINKED_ERROR;

  console.log("urlAuthError", urlAuthError); // TODO: Remove and display the error message not with a toast

  const [isPending, startTransition] = useTransition();
  const [showTwoFactor, setShowTwoFactor] = useState(false);

  const form = useForm<LoginSchemaType>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: LoginSchemaType) => {
    console.log("LOGIN", values, setShowTwoFactor);
    startTransition(() => {
      //   loginAction(values, callbackUrl)
      //     .then((data) => {
      //       if (data?.error) {
      //         console.log("LOGIN_ERROR", data);
      //       }
      //       if (data?.success) {
      //         console.info("LOGIN_SUCCESS", data);
      //       }
      //       if (data?.twoFactor) {
      //         setShowTwoFactor(true);
      //       }
      //     })
      //     .catch((err) => {
      //       console.error("AUTH_ERROR", err);
      //     });
    });
  };

  return (
    <Stack noValidate component="form" spacing={2} onSubmit={form.handleSubmit(onSubmit)}>
      <Header label="Sign in" />

      <Social />

      {showTwoFactor && (
        <Controller
          name="otp"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <InputField
              name="otp"
              label="Two-factor otp"
              value={value}
              onChange={onChange}
              error={Boolean(formState.errors.otp)}
              helperText={formState.errors.otp?.message}
            />
          )}
        />
      )}
      {!showTwoFactor && (
        <>
          <Controller
            name="email"
            control={form.control}
            render={({ field: { onChange, value }, formState }) => (
              <InputField
                name="email"
                type="email"
                label="Email"
                value={value}
                onChange={onChange}
                error={Boolean(formState.errors.email)}
                helperText={formState.errors.email?.message}
              />
            )}
          />

          <Controller
            name="password"
            control={form.control}
            render={({ field: { onChange, value }, formState }) => (
              <InputField
                name="password"
                type="password"
                label="Password"
                value={value}
                onChange={onChange}
                error={Boolean(formState.errors.password)}
                helperText={formState.errors.password?.message}
              />
            )}
          />
        </>
      )}

      <Button component={Link} href="/forgot-password" sx={{ alignSelf: "baseline" }}>
        Forgot your password?
      </Button>
      <Button type="submit" fullWidth variant="contained" disabled={isPending}>
        {showTwoFactor ? "Confirm" : "Sign in"}
      </Button>
      <Typography sx={{ textAlign: "center" }}>
        Don&apos;t have an account?{" "}
        <Button component={Link} href="/sign-up" sx={{ alignSelf: "center" }}>
          Sign up
        </Button>
      </Typography>
    </Stack>
  );
}
