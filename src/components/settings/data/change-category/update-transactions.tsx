import { Button, Card, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useState } from "react";
import { ConfirmDialog } from "./confirm-dialog";

const CardBox = styled(Card)(({ theme }) => ({
  paddingBlock: theme.spacing(4),
  paddingInline: theme.spacing(2),
  marginBottom: theme.spacing(2),
}));

export const UpdateTransactions = () => {
  const [open, setOpen] = useState(false);

  return (
    <CardBox variant="outlined">
      <div>
        <Typography variant="h5" fontWeight="bold">
          Update transactions
        </Typography>
        <Typography mb={3}>
          Select the group and replace the old category with a new one for all
          transactions.
        </Typography>
      </div>

      <Button variant="contained" onClick={() => setOpen(true)}>
        Update transactions
      </Button>
      <ConfirmDialog open={open} onClose={() => setOpen(false)} />
    </CardBox>
  );
};
