"use client";

// import { resetPasswordAction } from "@/server/actions/auth";
import { ResetPasswordSchema, ResetPasswordSchemaType } from "@/lib/schema/auth";
import { TRequestStatus } from "@/lib/types/common";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, FormControl, FormLabel, Stack, TextField } from "@mui/material";
import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { Header } from "./header";

export function ResetPassword() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [isPending, startTransition] = useTransition();
  const [requestStatus, setRequestStatus] = useState<TRequestStatus>({
    status: "idle",
  });

  console.log("requestStatus", requestStatus); // TODO: Remove and display the error message not with a toast

  const form = useForm<ResetPasswordSchemaType>({
    resolver: zodResolver(ResetPasswordSchema),
    defaultValues: {
      password: "",
    },
  });

  const onSubmit = (values: ResetPasswordSchemaType) => {
    setRequestStatus({ status: "loading" });
    console.log("RESET_PASSWORD", values, token);

    startTransition(() => {
      // resetPasswordAction(values, token)
      //   .then((data) => {
      //     if (data.error) {
      //       setRequestStatus({ status: "error", message: data.error });
      //     }
      //     if (data.success) {
      //       setRequestStatus({ status: "success", message: data.success });
      //     }
      //   })
      //   .catch((err) => {
      //     console.error("AUTH_ERROR", err);
      //     setRequestStatus({ status: "error", message: "Something went wrong" });
      //   });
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
