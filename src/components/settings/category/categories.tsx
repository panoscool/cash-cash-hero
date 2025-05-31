import { FormDialog } from "@/components/form-dialog";
import { InputSelect } from "@/components/form-fields/input-select";
import Loading from "@/components/loading";
import { useQs } from "@/hooks/use-qs";
import { useCategories, useCategory } from "@/hooks/use-service";
import { sortedCategories } from "@/lib/utils/category";
import { parseFormQuery } from "@/lib/utils/query-params";
import { AddRounded } from "@mui/icons-material";
import { Box, Button, Card, MenuItem, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { CategoriesList } from "./categories-list";
import { CategoryForm } from "./form";
import { useState } from "react";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { EntryType } from "@/lib/types/common";
import { Empty } from "@/components/empty";

export function Categories() {
  const { qs, query } = useQs<{ form?: string }>();
  const [type, setType] = useState<EntryType>("expense");
  const categoryId = parseFormQuery(query).id;

  const { data: categories, isLoading } = useCategories(type);
  const { data: category, isLoading: loadingCategory } = useCategory(categoryId);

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
            component={Link}
            href={qs({ form: "category" })}
            startIcon={<AddRounded />}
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
        <CategoriesList categories={sortedCategories(categories)} />
      </Empty>

      <FormDialog form="category" title={categoryId ? "Edit category" : "Create category"}>
        {loadingCategory ? <Loading /> : <CategoryForm category={category} />}
      </FormDialog>
    </Card>
  );
}
