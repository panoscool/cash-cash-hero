"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack } from "@mui/material";
import { sendGAEvent } from "@next/third-parties/google";
import { useRouter, useSearchParams } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ResetPasswordSchema,
  type ResetPasswordSchemaType,
} from "@/lib/schema/auth";
import { handleError } from "@/lib/utils/errors/handle-error";
import { resetPasswordAction } from "@/server/actions/auth";
import { InputField } from "../form-fields/input-field";
import { Header } from "./header";

export function ResetPassword() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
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
            sendGAEvent("event", "reset_password", { method: "email" });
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

  return (
    <Stack
      noValidate
      component="form"
      spacing={2}
      onSubmit={form.handleSubmit(onSubmit)}
    >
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
      <Button fullWidth type="submit" variant="contained" loading={isPending}>
        Reset password
      </Button>
    </Stack>
  );
}
