"use client";

// import { forgotPasswordAction } from "@/server/actions/auth";
import { ForgotPasswordSchema, ForgotPasswordSchemaType } from "@/lib/schema/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, FormControl, FormLabel, Stack, TextField } from "@mui/material";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { Header } from "./header";

export function ForgotPassword() {
  const [isPending, startTransition] = useTransition();

  const form = useForm<ForgotPasswordSchemaType>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (values: ForgotPasswordSchemaType) => {
    console.log("FORGOT_PASSWORD", values);
    startTransition(() => {
      //   forgotPasswordAction(values)
      //     .then((data) => {
      //       if (data.error) {
      //         console.error("FORGOT_PASSWORD_ERROR", data.error);
      //       }
      //       if (data.success) {
      //         console.log("FORGOT_PASSWORD_SUCCESS", data.success);
      //       }
      //     })
      //     .catch((err) => {
      //       console.error("AUTH_ERROR", err);
      //     });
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
