import { FormDialog } from "@/components/form-dialog";
import { AddRounded } from "@mui/icons-material";
import { Button, Card, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { CategoryForm } from "./form";

export function Categories() {
  return (
    <Card variant="outlined" sx={{ py: 4, px: 2, mb: 2 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <div>
          <Typography variant="h5" fontWeight="bold">
            Categories
          </Typography>
          <Typography mb={2}>Manage your categories for expenses and income.</Typography>
        </div>
        <Button
          startIcon={<AddRounded />}
          component={Link}
          href="/settings?tab=categories&form=category"
        >
          New
        </Button>
      </Stack>

      <FormDialog form="category" title="Create category">
        <CategoryForm />
      </FormDialog>
    </Card>
  );
}
