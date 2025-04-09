"use client";

import { useAppContext } from "@/context/app-context";
import { ResetPasswordSchema, ResetPasswordSchemaType } from "@/lib/schema/auth";
import { resetPasswordAction } from "@/server/actions/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, FormControl, FormLabel, Stack, TextField } from "@mui/material";
import { useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { Header } from "./header";

export function ResetPassword() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const { enqueueNotification } = useAppContext();
  const [isPending, startTransition] = useTransition();

  const form = useForm<ResetPasswordSchemaType>({
    resolver: zodResolver(ResetPasswordSchema),
    defaultValues: {
      password: "",
    },
  });

  const onSubmit = (values: ResetPasswordSchemaType) => {
    startTransition(() => {
      resetPasswordAction(values, token)
        .then((data) => {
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
    <Stack component="form" spacing={2} onSubmit={form.handleSubmit(onSubmit)}>
      <Header label="Reset password" />

      <FormControl>
        <FormLabel htmlFor="password">Email</FormLabel>
        <TextField
          type="password"
          {...form.register("password")}
          error={Boolean(form.formState.errors.password)}
          helperText={form.formState.errors.password?.message}
        />
      </FormControl>
      <Button fullWidth type="submit" variant="contained" disabled={isPending}>
        Reset password
      </Button>
    </Stack>
  );
}
