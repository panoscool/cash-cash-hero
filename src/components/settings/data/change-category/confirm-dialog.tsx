import { Box, Button, Dialog, DialogContent, Typography } from "@mui/material";

type Props = {
  open: boolean;
  onClose: () => void;
};

export const ConfirmDialog = ({ open, onClose }: Props) => {
  const handleDelete = () => {
    console.log("delete all transactions in the group");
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
          <Typography variant="h5" color="error" fontWeight="bold">
            Confirm update
          </Typography>
          <Typography color="text.secondary" textAlign="center" sx={{ mb: 2 }}>
            All the transactions in the specified group will be updated with the
            new category.
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Button fullWidth variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <Button
            fullWidth
            variant="contained"
            color="error"
            onClick={handleDelete}
          >
            Delete
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};
