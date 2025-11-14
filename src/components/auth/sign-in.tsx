"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack, Typography } from "@mui/material";
import { sendGAEvent } from "@next/third-parties/google";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { InputField } from "@/components/form-fields/input-field";
import { useQS } from "@/hooks/use-qs";
import { LoginSchema, type LoginSchemaType } from "@/lib/schema/auth";
import { handleError } from "@/lib/utils/errors/handle-error";
import { signinAction } from "@/server/actions/auth";
import { Header } from "./header";
import { OAuthErrorAlert } from "./oauth-error";
import { Social } from "./social";

export default function SignIn() {
  const router = useRouter();
  const { url, query } = useQS<{ otp_sent?: boolean }>();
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
            url.replace({ otp_sent: true });
          }
          if (data && data.redirect) {
            sendGAEvent("event", "signin", { method: "email" });
            router.push(data.redirect);
          }
          if (data.status === "ERROR") {
            enqueueSnackbar(data.message, { variant: "error" });
          }
        })
        .catch((err) => {
          const { message } = handleError(err);
          enqueueSnackbar(message, { variant: "error" });
        });
    });
  };

  const showOtp = query.otp_sent;

  return (
    <Stack
      noValidate
      component="form"
      spacing={2}
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <Header label="Sign in" />
      <OAuthErrorAlert />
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

      <Button
        component={Link}
        href="/forgot-password"
        sx={{ alignSelf: "baseline" }}
      >
        Forgot your password?
      </Button>
      <Button type="submit" fullWidth variant="contained" loading={isPending}>
        {showOtp ? "Confirm" : "Sign in"}
      </Button>
      <Typography sx={{ textAlign: "center" }}>
        Don&apos;t have an account?{" "}
        <Button
          type="button"
          component={Link}
          href="/sign-up"
          sx={{ alignSelf: "center" }}
        >
          Sign up
        </Button>
      </Typography>
    </Stack>
  );
}
