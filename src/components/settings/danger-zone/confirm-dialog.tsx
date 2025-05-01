import { InputField } from "@/components/form-fields/input-field";
import { useAppContext } from "@/context/app-context";
import { DeleteForeverRounded } from "@mui/icons-material";
import { Box, Button, Dialog, DialogContent, Typography } from "@mui/material";
import { alpha, styled } from "@mui/material/styles";
import { useState } from "react";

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
  const { user } = useAppContext();
  const [email, setEmail] = useState("");

  const disableDelete = user.email !== email;

  return (
    <Dialog maxWidth="xs" open={open} onClose={onClose}>
      <DialogContent sx={{ p: 4 }}>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mb: 3 }}>
          <DeleteIcon>
            <DeleteForeverRounded fontSize="large" />
          </DeleteIcon>
          <Typography variant="h5" color="error" fontWeight="bold">
            Confirm Account Deletion
          </Typography>
          <Typography color="text.secondary" textAlign="center" sx={{ mb: 2 }}>
            This action cannot be undone. All your data will be permanently deleted.
          </Typography>
        </Box>

        <Typography sx={{ mb: 1 }}>
          To confirm deletion, please type your email address: <strong>{user.email}</strong>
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
          <Button fullWidth variant="contained" color="error" disabled={disableDelete}>
            Delete account
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};
