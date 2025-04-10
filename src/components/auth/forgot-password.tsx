"use client";

import { useAppContext } from "@/context/app-context";
import { ForgotPasswordSchema, ForgotPasswordSchemaType } from "@/lib/schema/auth";
import { forgotPasswordAction } from "@/server/actions/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack } from "@mui/material";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { InputField } from "../input-field";
import { Header } from "./header";

export function ForgotPassword() {
  const { enqueueNotification } = useAppContext();
  const [isPending, startTransition] = useTransition();

  const form = useForm<ForgotPasswordSchemaType>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (values: ForgotPasswordSchemaType) => {
    startTransition(() => {
      forgotPasswordAction(values)
        .then((data) => {
          if (data.error) {
            enqueueNotification({ message: data.error, options: { variant: "error" } });
          }
          if (data.success) {
            enqueueNotification({ message: data.success, options: { variant: "success" } });
          }
        })
        .catch((err) => {
          console.error("AUTH_ERROR", err);
          enqueueNotification({ message: "An error occurred", options: { variant: "error" } });
        });
    });
  };

  return (
    <Stack noValidate spacing={2} component="form" onSubmit={form.handleSubmit(onSubmit)}>
      <Header label="Forgot password" />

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
      <Button type="submit" variant="contained" disabled={isPending}>
        Send reset link
      </Button>
    </Stack>
  );
}
