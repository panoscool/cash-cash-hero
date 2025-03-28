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
import { loginAction } from "@/server/actions/auth";

const OAUTH_NOT_LINKED_ERROR = "OAuthAccountNotLinked";

export default function SignIn() {
  const searchParams = useSearchParams();
  const urlAuthError = searchParams.get("error") === OAUTH_NOT_LINKED_ERROR;

  console.log("urlAuthError", urlAuthError); // TODO: Remove and display the error message not with a toast

  const [showOtp, setShowOtp] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<LoginSchemaType>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
      otp: "",
    },
  });

  const onSubmit = (values: LoginSchemaType) => {
    startTransition(() => {
      loginAction(values)
        .then((data) => {
          if (data?.error) {
            console.log("LOGIN_ERROR", data);
          }

          if (data?.reason === "otp_sent") {
            setShowOtp(true);
          }
        })
        .catch((err) => {
          console.error("AUTH_ERROR", err);
        });
    });
  };

  return (
    <Stack noValidate component="form" spacing={2} onSubmit={form.handleSubmit(onSubmit)}>
      <Header label="Sign in" />

      <Social />

      {showOtp && (
        <Controller
          name="otp"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <InputField
              name="otp"
              label="OTP code"
              value={value}
              onChange={onChange}
              error={Boolean(formState.errors.otp)}
              helperText={formState.errors.otp?.message}
            />
          )}
        />
      )}
      {!showOtp && (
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
        {showOtp ? "Confirm" : "Sign in"}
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
