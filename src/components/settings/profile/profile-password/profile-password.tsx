import { Card, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import { useTransition } from "react";
import type { PasswordSchemaType } from "@/lib/schema/user";
import { handleError } from "@/lib/utils/errors/handle-error";
import { updateUserPasswordAction } from "@/server/actions/user";
import { PasswordForm } from "./form";

export function ProfilePasswordForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const onSubmit = async (data: PasswordSchemaType) => {
    startTransition(() => {
      updateUserPasswordAction(data)
        .then((res) => {
          if (res.status === "SUCCESS") {
            router.refresh();
            enqueueSnackbar(res.message, { variant: "success" });
          }
          if (res.status === "ERROR") {
            enqueueSnackbar(res.message, { variant: "error" });
          }
        })
        .catch((err) => {
          const { message } = handleError(err);
          enqueueSnackbar(message, { variant: "error" });
        });
    });
  };

  return (
    <Card variant="outlined" sx={{ py: 4, px: 2, mb: 2 }}>
      <Typography variant="h5" fontWeight="bold">
        Password
      </Typography>
      <Typography mb={2}>
        Change your password to keep your account secure.
      </Typography>

      <PasswordForm isPending={isPending} onUpdate={onSubmit} />
    </Card>
  );
}
