"use client";

import { Emoji } from "@/components/emoji";
import { InputSelect } from "@/components/input-select";
import { useCategories, useGroups } from "@/hooks/use-service";
import { CURRENCIES } from "@/lib/constants";
import { PreferencesSchema } from "@/lib/schema/user";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, Card, MenuItem, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { Controller, useForm } from "react-hook-form";

function GridLayout({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <Grid container spacing={2} component={Card} padding={2} alignItems="center">
      <Grid size={{ xs: 12, md: 8 }}>
        <Typography>{label}</Typography>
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
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <GridLayout label="Group">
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

      <GridLayout label="Category">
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

      <GridLayout label="Currency">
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
    </Box>
  );
}
