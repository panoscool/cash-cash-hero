"use client";

import { forgotPasswordAction } from "@/server/actions/auth";
import { ForgotPasswordSchema, ForgotPasswordSchemaType } from "@/lib/schema/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, FormControl, FormLabel, Stack, TextField } from "@mui/material";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { Header } from "./header";
import { useAppContext } from "@/context/app-context";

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

      <FormControl>
        <FormLabel htmlFor="email">Email</FormLabel>
        <TextField
          type="email"
          {...form.register("email")}
          error={Boolean(form.formState.errors.email)}
          helperText={form.formState.errors.email?.message}
        />
      </FormControl>
      <Button type="submit" variant="contained" disabled={isPending}>
        Send reset link
      </Button>
    </Stack>
  );
}
