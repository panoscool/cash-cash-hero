"use client";

import { useAppContext } from "@/context/app-context";
import { UserSchemaType } from "@/lib/schema/user";
import { updateUserNameAction } from "@/server/actions/user";
import { Card, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { PersonalInformationForm } from "./form";
import { enqueueSnackbar } from "notistack";

export function ProfileForm() {
  const router = useRouter();
  const { user: currentUser } = useAppContext();
  const [isPending, startTransition] = useTransition();

  const onSubmit = async (data: UserSchemaType) => {
    startTransition(() => {
      updateUserNameAction(data)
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
        Personal information
      </Typography>
      <Typography mb={2}>Update your personal details.</Typography>

      <PersonalInformationForm user={currentUser} isPending={isPending} onUpdate={onSubmit} />
    </Card>
  );
}
