import { FormDialog } from "@/components/form-dialog";
import { AddRounded } from "@mui/icons-material";
import { Button, Card, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { GroupForm } from "./form";

export function Groups() {
  return (
    <Card variant="outlined" sx={{ py: 4, px: 2, mb: 2 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <div>
          <Typography variant="h5" fontWeight="bold">
            Groups
          </Typography>
          <Typography mb={2}>Manage your groups and their members.</Typography>
        </div>

        <Button startIcon={<AddRounded />} component={Link} href="/settings?tab=groups&form=group">
          New
        </Button>
      </Stack>

      <FormDialog form="group" title="Create group">
        <GroupForm />
      </FormDialog>
    </Card>
  );
}
