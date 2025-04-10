"use client";

import { PasswordSchemaType } from "@/lib/schema/user";
import { updateUserPasswordAction } from "@/server/actions/user";
import { Card, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { PasswordForm } from "./form";
import { enqueueSnackbar } from "notistack";

export function ProfilePasswordForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const onSubmit = async (data: PasswordSchemaType) => {
    startTransition(() => {
      updateUserPasswordAction(data)
        .then((res) => {
          if (res.success) {
            router.refresh();
            enqueueSnackbar(res.success, { variant: "success" });
          }
          if (res.error) {
            enqueueSnackbar(res.error, { variant: "error" });
          }
        })
        .catch((err) => {
          console.error(err);
          enqueueSnackbar(err.message, { variant: "error" });
        });
    });
  };

  return (
    <Card variant="outlined" sx={{ py: 4, px: 2, mb: 2 }}>
      <Typography variant="h5" fontWeight="bold">
        Password
      </Typography>
      <Typography mb={2}>Change your password to keep your account secure.</Typography>

      <PasswordForm isPending={isPending} onUpdate={onSubmit} />
    </Card>
  );
}
