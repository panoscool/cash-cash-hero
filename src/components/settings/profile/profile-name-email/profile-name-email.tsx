import { Card, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import { useTransition } from "react";
import { useAppContext } from "@/context/app-context";
import type { UserSchemaType } from "@/lib/schema/user";
import { handleError } from "@/lib/utils/errors/handle-error";
import { updateUserNameAction } from "@/server/actions/user";
import { PersonalInformationForm } from "./form";

export function ProfileForm() {
  const router = useRouter();
  const { user: currentUser } = useAppContext();
  const [isPending, startTransition] = useTransition();

  const onSubmit = async (data: UserSchemaType) => {
    startTransition(() => {
      updateUserNameAction(data)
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
        Personal information
      </Typography>
      <Typography mb={2}>Update your personal details.</Typography>

      <PersonalInformationForm
        user={currentUser}
        isPending={isPending}
        onUpdate={onSubmit}
      />
    </Card>
  );
}
