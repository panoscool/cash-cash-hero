import { Card } from "@mui/material";
import { useState } from "react";
import { Empty } from "@/components/empty";
import { FormDialog } from "@/components/form-dialog";
import Loading from "@/components/loading";
import { useCategories, useCategory } from "@/hooks/use-service";
import type { EntryType } from "@/lib/types/common";
import { sortedCategories } from "@/lib/utils/category";
import { CategoriesHeader } from "./categories-header";
import { CategoriesList } from "./categories-list";
import { CategoryForm } from "./form";

export function Categories() {
  const [type, setType] = useState<EntryType>("expense");
  const [dialogOpen, setDialogOpen] = useState<{
    id: string | null;
    form: string | null;
  }>({
    id: null,
    form: null,
  });

  const { data: categories, isLoading } = useCategories(type);
  const { data: category, isLoading: loadingCategory } = useCategory(
    dialogOpen.id,
  );

  const handleClose = () => {
    setDialogOpen({ id: null, form: null });
  };

  return (
    <Card variant="outlined" sx={{ py: 4, px: 2, mb: 2 }}>
      <CategoriesHeader
        type={type}
        setType={setType}
        setDialogOpen={setDialogOpen}
      />

      <Empty
        loading={isLoading}
        showIcon={true}
        emptyState="No categories found"
        hasData={!!categories?.length}
        sx={{ mt: 2 }}
      >
        <CategoriesList
          categories={sortedCategories(categories)}
          setDialogOpen={setDialogOpen}
        />
      </Empty>

      <FormDialog
        onClose={handleClose}
        open={dialogOpen.form === "category"}
        title={dialogOpen.id ? "Edit category" : "Create category"}
      >
        {loadingCategory ? (
          <Loading />
        ) : (
          <CategoryForm category={category} onClose={handleClose} />
        )}
      </FormDialog>
    </Card>
  );
}
