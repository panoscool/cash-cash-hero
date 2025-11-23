import { Alert, Button, Card, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useState } from "react";
import { generateListIndex } from "@/lib/utils/list-index";
import { ConfirmDialog } from "./confirm-dialog";

const CardBox = styled(Card)(({ theme }) => ({
  paddingBlock: theme.spacing(4),
  paddingInline: theme.spacing(2),
  marginBottom: theme.spacing(2),
  outline: `1px solid ${theme.palette.error.main}`,
}));

const Ul = styled("ul")(({ theme }) => ({
  listStyleType: "disc",
  margin: 0,
  paddingLeft: theme.spacing(2),
  color: theme.palette.text.secondary,
}));

const warningList = [
  "Your profile information",
  "Any data you've created or uploaded",
  "All your groups, categories, and transactions",
];

export const DangerZone = () => {
  const [open, setOpen] = useState(false);

  return (
    <CardBox variant="outlined">
      <div>
        <Typography variant="h5" fontWeight="bold" color="error.main">
          Danger Zone
        </Typography>
        <Typography mb={2}>
          Permanently delete your account and all associated data.
        </Typography>
        <Typography color="text.secondary" mb={3}>
          When you delete your account, all of your data will be permanently
          removed. This action cannot be undone.
        </Typography>
      </div>

      <Alert severity="warning" sx={{ mb: 3 }}>
        Warning: This will immediately delete:
        <Ul>
          {warningList.map((item) => (
            <Typography key={generateListIndex(item)} component="li">
              {item}
            </Typography>
          ))}
        </Ul>
      </Alert>

      <Button variant="contained" color="error" onClick={() => setOpen(true)}>
        Delete my account
      </Button>
      <ConfirmDialog open={open} onClose={() => setOpen(false)} />
    </CardBox>
  );
};
