"use client";

import { useQs } from "@/hooks/use-qs";
import { ForgotPasswordSchema, ForgotPasswordSchemaType } from "@/lib/schema/auth";
import { forgotPasswordAction } from "@/server/actions/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack } from "@mui/material";
import { useRouter } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { InputField } from "../form-fields/input-field";
import { EmailSentMessage } from "./email-sent-message";
import { Header } from "./header";
import { handleError } from "@/lib/utils/errors/handle-error";
import { sendGAEvent } from "@next/third-parties/google";

export function ForgotPassword() {
  const router = useRouter();
  const { qs, query } = useQs<{ email_sent?: boolean }>();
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
          if (data.status === "SUCCESS") {
            sendGAEvent("event", "forgot_password", { method: "email" });
            router.replace(qs({ email_sent: true }));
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

  const emailSent = query.email_sent;

  return (
    <Stack noValidate spacing={2} component="form" onSubmit={form.handleSubmit(onSubmit)}>
      <Header label="Forgot password" />

      {emailSent && <EmailSentMessage />}

      {!emailSent && (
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
          <Button type="submit" variant="contained" disabled={isPending}>
            Send reset link
          </Button>
        </>
      )}
    </Stack>
  );
}
