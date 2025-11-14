import { DeleteForeverRounded } from "@mui/icons-material";
import { Box, Button, Dialog, DialogContent, Typography } from "@mui/material";
import { alpha, styled } from "@mui/material/styles";
import { useRouter } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import { useState, useTransition } from "react";
import { InputField } from "@/components/form-fields/input-field";
import { useAppContext } from "@/context/app-context";
import { handleError } from "@/lib/utils/errors/handle-error";
import { deleteUserAction } from "@/server/actions/user";

const DeleteIcon = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: 80,
  height: 80,
  borderRadius: "50%",
  marginBottom: theme.spacing(2),
  color: theme.palette.error.main,
  backgroundColor: alpha(theme.palette.error.main, 0.2),
}));

type Props = {
  open: boolean;
  onClose: () => void;
};

export const ConfirmDialog = ({ open, onClose }: Props) => {
  const router = useRouter();
  const { user } = useAppContext();
  const [email, setEmail] = useState("");
  const [isPending, startTransition] = useTransition();

  const disableDelete = user.email !== email || isPending;

  const handleDelete = () => {
    startTransition(() => {
      deleteUserAction(email)
        .then((res) => {
          if (res.status === "SUCCESS") {
            router.push("/");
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
    <Dialog maxWidth="xs" open={open} onClose={onClose}>
      <DialogContent sx={{ p: 4 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mb: 3,
          }}
        >
          <DeleteIcon>
            <DeleteForeverRounded fontSize="large" />
          </DeleteIcon>
          <Typography variant="h5" color="error" fontWeight="bold">
            Confirm Account Deletion
          </Typography>
          <Typography color="text.secondary" textAlign="center" sx={{ mb: 2 }}>
            This action cannot be undone. All your data will be permanently
            deleted.
          </Typography>
        </Box>

        <Typography sx={{ mb: 1 }}>
          To confirm deletion, please type your email address:{" "}
          <strong>{user.email}</strong>
        </Typography>
        <InputField
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          sx={{ mb: 3 }}
        />

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Button fullWidth variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <Button
            fullWidth
            variant="contained"
            color="error"
            disabled={disableDelete}
            onClick={handleDelete}
          >
            Delete
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};
