"use client";

import { useCategories, useGroups } from "@/hooks/use-service";
import { CURRENCIES } from "@/lib/constants";
import { PreferencesSchema, PreferencesSchemaType } from "@/lib/schema/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, Card, Divider, Grid, Typography } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { InputAutocomplete } from "../form-fields/input-autocomplete";
import {
  RenderCategory,
  RenderCurrency,
  RenderGroup,
} from "../form-fields/input-autocomplete-render-option";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";

type LayoutProps = {
  children: React.ReactNode;
  title: string;
  subtitle: string;
};

const MAX_WIDTH = 240;

function GridLayout({ children, title, subtitle }: LayoutProps) {
  return (
    <Grid container spacing={2} padding={2} alignItems="center">
      <Grid size={{ xs: 12, md: 8 }}>
        <Typography fontWeight="bold">{title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>{children}</Grid>
    </Grid>
  );
}

export function ProfilePreferences() {
  const { data: groups } = useGroups();
  const { data: categories } = useCategories();

  const form = useForm({
    resolver: zodResolver(PreferencesSchema),
    values: {
      // group: currentUser?.preferences?.group ?? "",
      // category: currentUser?.preferences?.category ?? "",
      // currency: currentUser?.preferences?.currency ?? "",
    },
  });

  const onSubmit = (data: PreferencesSchemaType) => {
    console.log("submit", data);
  };

  return (
    <Card
      variant="outlined"
      component="form"
      autoComplete="off"
      sx={{ py: 4, px: 2, mb: 2 }}
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <Typography variant="h5" fontWeight="bold">
        Default options
      </Typography>
      <Typography mb={2}>Set your default options for new content.</Typography>

      <GridLayout
        title="Group"
        subtitle="When creating new transactions, this group will be pre-selected."
      >
        <Controller
          name="group"
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputAutocomplete
              value={value}
              options={groups?.map((group) => ({
                value: group.id,
                label: group.name,
              }))}
              inputProps={{
                placeholder: "Select a group",
              }}
              getOptionLabel={(option) => capitalizeFirstLetter(option.label)}
              onChange={(_, newValue) => onChange(newValue?.value)}
              renderOptionComponent={({ option }) => <RenderGroup option={option} />}
              sx={{ maxWidth: MAX_WIDTH }}
            />
          )}
        />
      </GridLayout>

      <Divider sx={{ marginInline: 2 }} />

      <GridLayout
        title="Category"
        subtitle="When creating new transactions, this category will be pre-selected."
      >
        <Controller
          name="category"
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputAutocomplete
              value={value}
              options={categories?.map((category) => ({
                key: category.icon,
                value: category.id,
                label: category.name,
              }))}
              inputProps={{
                placeholder: "Select a category",
              }}
              getOptionLabel={(option) => `${option.key}  ${capitalizeFirstLetter(option.label)}`}
              onChange={(_, newValue) => onChange(newValue?.value)}
              renderOptionComponent={({ option }) => <RenderCategory option={option} />}
              sx={{ maxWidth: MAX_WIDTH }}
            />
          )}
        />
      </GridLayout>

      <Divider sx={{ marginInline: 2 }} />

      <GridLayout
        title="Currency"
        subtitle="This currency will be pre-selected for new groups and transactions."
      >
        <Controller
          name="currency"
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputAutocomplete
              value={value}
              options={CURRENCIES}
              inputProps={{
                placeholder: "Select a currency",
              }}
              getOptionLabel={(option) => option.value}
              onChange={(_, newValue) => onChange(newValue?.value)}
              renderOptionComponent={({ option }) => <RenderCurrency option={option} />}
              sx={{ maxWidth: MAX_WIDTH }}
            />
          )}
        />
      </GridLayout>

      <Box textAlign="right">
        <Button type="submit" variant="contained">
          Save
        </Button>
      </Box>
    </Card>
  );
}
