"use client";

import { Emoji } from "@/components/emoji";
import { InputSelect } from "@/components/input-select";
import { useCategories, useGroups } from "@/hooks/use-service";
import { CURRENCIES } from "@/lib/constants";
import { PreferencesSchema } from "@/lib/schema/user";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, Card, Divider, MenuItem, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { Controller, useForm } from "react-hook-form";

type LayoutProps = {
  children: React.ReactNode;
  title: string;
  subtitle: string;
};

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

  return (
    <Card variant="outlined" sx={{ py: 4, px: 2, mb: 2 }}>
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
            <InputSelect
              displayEmpty
              value={value}
              onChange={onChange}
              sx={{ maxWidth: 200 }}
              renderValue={(value) => value || "None"}
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              {groups?.map((group) => (
                <MenuItem key={group.id} value={group.id}>
                  {capitalizeFirstLetter(group.name)}
                </MenuItem>
              ))}
            </InputSelect>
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
            <InputSelect
              displayEmpty
              value={value}
              onChange={onChange}
              sx={{ maxWidth: 200 }}
              renderValue={(value) => value || "None"}
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              {categories?.map((category) => (
                <MenuItem key={category.id} value={category.id}>
                  <Emoji symbol={category.icon} sx={{ fontSize: 24, mr: 1 }} />
                  <Typography>{capitalizeFirstLetter(category.name)}</Typography>
                </MenuItem>
              ))}
            </InputSelect>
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
            <InputSelect
              displayEmpty
              value={value}
              onChange={onChange}
              sx={{ maxWidth: 200 }}
              renderValue={(value) => value || "None"}
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              {CURRENCIES?.map((currency) => (
                <MenuItem
                  key={currency.value}
                  value={currency.value}
                  sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}
                >
                  <Typography>{currency.value}</Typography>
                  <Typography variant="body2">{currency.label}</Typography>
                </MenuItem>
              ))}
            </InputSelect>
          )}
        />
      </GridLayout>

      <Box textAlign="right">
        <Button variant="contained">Save</Button>
      </Box>
    </Card>
  );
}
