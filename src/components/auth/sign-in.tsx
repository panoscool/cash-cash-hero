"use client";

import { InputField } from "@/components/form-fields/input-field";
import { useQs } from "@/hooks/use-qs";
import { LoginSchema, LoginSchemaType } from "@/lib/schema/auth";
import { signinAction } from "@/server/actions/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { Header } from "./header";
import { Social } from "./social";
import { enqueueSnackbar } from "notistack";

const OAUTH_NOT_LINKED_ERROR = "OAuthAccountNotLinked";

export default function SignIn() {
  const router = useRouter();
  const { qs, query } = useQs();
  const searchParams = useSearchParams();
  const urlAuthError = searchParams.get("error") === OAUTH_NOT_LINKED_ERROR;

  console.log("urlAuthError", urlAuthError); // TODO: Remove and display the error message not with a toast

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
      signinAction(values)
        .then((data) => {
          if (data && data.reason === "otp_sent") {
            router.push(qs({ otp_step: true }));
          }
          if (data && data.redirect) {
            router.push(data.redirect);
          }
        })
        .catch((err) => {
          console.error("AUTH_ERROR", err);
          enqueueSnackbar(err.message, { variant: "error" });
        });
    });
  };

  const showOtp = query.otp_step;

  return (
    <Stack noValidate component="form" spacing={2} onSubmit={form.handleSubmit(onSubmit)}>
      <Header label="Sign in" />
      {!showOtp && <Social />}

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
        <Button type="button" component={Link} href="/sign-up" sx={{ alignSelf: "center" }}>
          Sign up
        </Button>
      </Typography>
    </Stack>
  );
}
