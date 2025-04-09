"use client";

import { InputField } from "@/components/input-field";
import { useAppContext } from "@/context/app-context";
import { useQs } from "@/hooks/use-qs";
import { RegisterSchema, RegisterSchemaType } from "@/lib/schema/auth";
import { signupAction } from "@/server/actions/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { Header } from "./header";
import { Social } from "./social";

export default function SignUp() {
  const router = useRouter();
  const { qs, query } = useQs();
  const { enqueueNotification } = useAppContext();
  const [isPending, startTransition] = useTransition();

  const form = useForm<RegisterSchemaType>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      email: "",
      password: "",
      name: "",
      otp: "",
    },
  });

  const onSubmit = (values: RegisterSchemaType) => {
    startTransition(() => {
      signupAction(values)
        .then((data) => {
          if (data && "reason" in data && data.reason === "otp_sent") {
            router.push(qs({ otp_step: true }));
            enqueueNotification({ message: "OTP sent", options: { variant: "info" } });
          }
        })
        .catch((err) => {
          console.error("AUTH_ERROR", err);
          enqueueNotification({ message: "An error occurred", options: { variant: "error" } });
        });
    });
  };

  const showOtp = query.otp_step;

  return (
    <Stack noValidate component="form" spacing={2} onSubmit={form.handleSubmit(onSubmit)}>
      <Header label="Sign up" />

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
            name="name"
            control={form.control}
            render={({ field: { onChange, value }, formState }) => (
              <InputField
                name="name"
                label="Name"
                value={value}
                onChange={onChange}
                error={Boolean(formState.errors.name)}
                helperText={formState.errors.name?.message}
              />
            )}
          />
          <Controller
            name="email"
            control={form.control}
            render={({ field: { onChange, value }, formState }) => (
              <InputField
                name="email"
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

      <Button fullWidth type="submit" variant="contained" disabled={isPending}>
        {showOtp ? "Confirm" : "Sign up"}
      </Button>
      <Typography sx={{ textAlign: "center" }}>
        Already have an account?{" "}
        <Button component={Link} href="/sign-in" sx={{ alignSelf: "center" }}>
          Sign in
        </Button>
      </Typography>
    </Stack>
  );
}
