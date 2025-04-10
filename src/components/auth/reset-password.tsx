"use client";

import { useAppContext } from "@/context/app-context";
import { ResetPasswordSchema, ResetPasswordSchemaType } from "@/lib/schema/auth";
import { resetPasswordAction } from "@/server/actions/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack } from "@mui/material";
import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { InputField } from "../input-field";
import { Header } from "./header";

export function ResetPassword() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const { enqueueNotification } = useAppContext();
  const [isPending, startTransition] = useTransition();

  const form = useForm<ResetPasswordSchemaType>({
    resolver: zodResolver(ResetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (values: ResetPasswordSchemaType) => {
    startTransition(() => {
      resetPasswordAction(values, token)
        .then((data) => {
          if (data && data.redirect) {
            router.push(data.redirect);
          }
          if (data.error) {
            enqueueNotification({ message: data.error, options: { variant: "error" } });
          } else {
            enqueueNotification({ message: "Password updated", options: { variant: "success" } });
          }
        })
        .catch((err) => {
          console.error("AUTH_ERROR", err);
          enqueueNotification({ message: "An error occurred", options: { variant: "error" } });
        });
    });
  };

  return (
    <Stack noValidate component="form" spacing={2} onSubmit={form.handleSubmit(onSubmit)}>
      <Header label="Reset password" />

      <Controller
        name="password"
        control={form.control}
        render={({ field: { onChange, value }, formState }) => (
          <InputField
            name="password"
            type="password"
            label="New password"
            value={value}
            onChange={onChange}
            error={Boolean(formState.errors.password)}
            helperText={formState.errors.password?.message}
          />
        )}
      />
      <Controller
        name="confirmPassword"
        control={form.control}
        render={({ field: { onChange, value }, formState }) => (
          <InputField
            name="confirmPassword"
            type="password"
            label="Confirm password"
            value={value}
            onChange={onChange}
            error={Boolean(formState.errors.confirmPassword)}
            helperText={formState.errors.confirmPassword?.message}
          />
        )}
      />
      <Button fullWidth type="submit" variant="contained" disabled={isPending}>
        Reset password
      </Button>
    </Stack>
  );
}
