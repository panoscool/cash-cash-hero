"use client";

import { Emoji } from "@/components/emoji";
import TruncateTypography from "@/components/truncate-typography";
import { TCategory } from "@/lib/types/category";
import { Card, Grid } from "@mui/material";
import { styled } from "@mui/material/styles";
import { CategoryActions } from "./category-actions";

const Item = styled(Card)(({ theme }) => ({
  position: "relative",
  paddingBlock: theme.spacing(2),
  paddingInline: theme.spacing(4),
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: 138,
}));

type Props = {
  categories: TCategory[];
  setDialogOpen: (open: { id: string | null; form: string | null }) => void;
};

export function CategoriesList({ categories, setDialogOpen }: Props) {
  return (
    <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }} sx={{ mt: 2 }}>
      {categories?.map((category) => (
        <Grid key={category.id}>
          <Item>
            <CategoryActions categoryId={category.id} setDialogOpen={setDialogOpen} />

            <Emoji symbol={category.icon} label={category.name} />
            <TruncateTypography
              variant="caption"
              textTransform="capitalize"
              text={category.name}
              width={138}
            />
          </Item>
        </Grid>
      ))}
    </Grid>
  );
}
