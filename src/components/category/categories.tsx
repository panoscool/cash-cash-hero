"use client";

import { Emoji } from "@/components/emoji";
import { TCategory } from "@/lib/types/category";
import { EDialogs } from "@/lib/types/common";
import { Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { styled } from "@mui/material/styles";
import Link from "next/link";

const LinkItem = styled(Link)(({ theme }) => ({
  position: "relative",
  paddingBlock: theme.spacing(2),
  paddingInline: theme.spacing(4),
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[1],
  textDecoration: "none",
  transition: "background-color .24s ease-in-out",

  "&:hover": { cursor: "pointer", backgroundColor: theme.palette.action.hover },
}));

export function Categories({ categories }: { categories: TCategory[] }) {
  return (
    <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }} sx={{ mt: 2 }}>
      {categories?.map((category) => (
        <Grid key={category.id}>
          <LinkItem href={`?${EDialogs.Category}=${category.id}`}>
            <Emoji symbol={category.icon} label={category.name} />
            <Typography variant="caption" color="text.primary">
              {category.name}
            </Typography>
          </LinkItem>
        </Grid>
      ))}
    </Grid>
  );
}
