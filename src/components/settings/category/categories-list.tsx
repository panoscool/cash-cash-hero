"use client";

import { Card, Grid } from "@mui/material";
import { styled } from "@mui/material/styles";
import { Emoji } from "@/components/emoji";
import TruncateTypography from "@/components/truncate-typography";
import type { TCategory } from "@/lib/types/category";
import { CategoryActions } from "./category-actions";

const Item = styled(Card)(({ theme }) => ({
  position: "relative",
  paddingBlock: theme.spacing(2),
  paddingInline: theme.spacing(4),
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
}));

type Props = {
  categories: TCategory[];
  setDialogOpen: (open: { id: string | null; form: string | null }) => void;
};

export function CategoriesList({ categories, setDialogOpen }: Props) {
  return (
    <Grid container spacing={{ xs: 2, md: 3 }} sx={{ mt: 2 }}>
      {categories?.map((category) => (
        <Grid key={category.id} size={{ xs: 6, sm: 3, md: 2 }}>
          <Item>
            <CategoryActions
              categoryId={category.id}
              setDialogOpen={setDialogOpen}
            />
            <Emoji symbol={category.icon} label={category.name} />
            <TruncateTypography
              variant="caption"
              textTransform="capitalize"
              text={category.name}
            />
          </Item>
        </Grid>
      ))}
    </Grid>
  );
}
