import { Empty } from "@/components/empty";
import { FormDialog } from "@/components/form-dialog";
import { InputSelect } from "@/components/form-fields/input-select";
import Loading from "@/components/loading";
import { useCategories, useCategory } from "@/hooks/use-service";
import { EntryType } from "@/lib/types/common";
import { sortedCategories } from "@/lib/utils/category";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { AddRounded } from "@mui/icons-material";
import { Box, Button, Card, MenuItem, Stack, Typography } from "@mui/material";
import { useState } from "react";
import { CategoriesList } from "./categories-list";
import { CategoryForm } from "./form";

export function Categories() {
  const [type, setType] = useState<EntryType>("expense");
  const [dialogOpen, setDialogOpen] = useState<{ id: string | null; form: string | null }>({
    id: null,
    form: null,
  });

  const { data: categories, isLoading } = useCategories(type);
  const { data: category, isLoading: loadingCategory } = useCategory(dialogOpen.id);

  const handleClose = () => {
    setDialogOpen({ id: null, form: null });
  };

  return (
    <Card variant="outlined" sx={{ py: 4, px: 2, mb: 2 }}>
      <Stack
        direction={{ xs: "column", md: "row" }}
        sx={{
          justifyContent: "space-between",
          xs: { alignItems: "flex-start" },
          md: { alignItems: "center" },
        }}
      >
        <div>
          <Typography variant="h5" fontWeight="bold">
            Categories
          </Typography>
          <Typography sx={{ mb: 2 }}>Manage your categories for expenses and income.</Typography>
        </div>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box sx={{ marginRight: { xs: "auto" } }}>
            <InputSelect
              value={type}
              onChange={(e) => setType(e.target.value as EntryType)}
              sx={{ borderRadius: "12px" }}
            >
              {["expense", "income"].map((type) => (
                <MenuItem key={type} value={type}>
                  {capitalizeFirstLetter(type)}
                </MenuItem>
              ))}
            </InputSelect>
          </Box>
          <Button
            variant="outlined"
            startIcon={<AddRounded />}
            onClick={() => setDialogOpen({ id: null, form: "category" })}
            sx={{ paddingBlock: "7px" }}
          >
            New
          </Button>
        </Box>
      </Stack>

      <Empty
        loading={isLoading}
        showIcon={true}
        emptyState="No categories found"
        hasData={!!categories?.length}
        sx={{ mt: 2 }}
      >
        <CategoriesList categories={sortedCategories(categories)} setDialogOpen={setDialogOpen} />
      </Empty>

      <FormDialog
        onClose={handleClose}
        open={dialogOpen.form === "category"}
        title={dialogOpen.id ? "Edit category" : "Create category"}
      >
        {loadingCategory ? <Loading /> : <CategoryForm category={category} onClose={handleClose} />}
      </FormDialog>
    </Card>
  );
}
