"use client";

import { InputField } from "@/components/input-field";
import { InputSelect } from "@/components/input-select";
import { InputSwitch } from "@/components/input-switch";
import { CURRENCIES, GROUP_TYPES } from "@/lib/constants";
import { mapGroupToFormValues } from "@/lib/utils/form";
import { GroupSchema, GroupSchemaType } from "@/lib/schema/group";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { EGroupType, TGroup } from "@/lib/types/group";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, MenuItem, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { Controller, useForm } from "react-hook-form";
import { useActions } from "./use-actions";

const INITIAL_VALUES = {
  name: "",
  type: EGroupType.Personal,
  currency: "AED",
  description: "",
  is_active: true,
  is_default: false,
};

export function GroupForm({ group }: { group?: TGroup }) {
  const { isPending, onSubmitCreate, onSubmitUpdate, onDeleteGroup } = useActions(group?.id);

  const form = useForm({
    resolver: zodResolver(GroupSchema),
    values: group ? mapGroupToFormValues(group) : INITIAL_VALUES,
  });

  const isEditing = !!group?.id;

  const onSubmit = (data: GroupSchemaType) => {
    if (isEditing) {
      onSubmitUpdate(data);
    } else {
      onSubmitCreate(data);
    }
  };

  return (
    <Grid
      container
      spacing={1}
      sx={{ pt: 2 }}
      component="form"
      autoComplete="off"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <Grid size={12}>
        <Controller
          name="name"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <InputField
              name="name"
              label="Name"
              value={value}
              onChange={onChange}
              error={Boolean(formState.errors.name)}
            />
          )}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Controller
          name="type"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <InputSelect
              name="type"
              label="Type"
              value={value}
              onChange={onChange}
              error={Boolean(formState.errors.type)}
              renderValue={(value: string) => capitalizeFirstLetter(value)}
            >
              {GROUP_TYPES.map((type) => (
                <MenuItem key={type} value={type}>
                  {capitalizeFirstLetter(type)}
                </MenuItem>
              ))}
            </InputSelect>
          )}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Controller
          name="currency"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <InputSelect
              name="currency"
              label="Currency"
              value={value}
              onChange={onChange}
              renderValue={(value: string) => value}
              error={Boolean(formState.errors.currency)}
            >
              {CURRENCIES.map((currency) => (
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
      </Grid>

      <Grid size={12}>
        <Controller
          name="description"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <InputField
              multiline
              rows={2}
              name="description"
              label="Description"
              value={value}
              onChange={onChange}
              placeholder="Add a group description..."
              error={Boolean(formState.errors.description)}
            />
          )}
        />
      </Grid>

      <Grid size={12}>
        <Controller
          name="is_active"
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputSwitch name="active" label="Active" checked={value} onChange={onChange} />
          )}
        />
      </Grid>

      <Box sx={{ display: "flex", justifyContent: "flex-end", flex: 1, gap: 1, mt: 2 }}>
        {isEditing && (
          <Button
            type="button"
            color="error"
            variant="outlined"
            disabled={isPending}
            onClick={onDeleteGroup}
          >
            Delete
          </Button>
        )}
        <Button type="submit" variant="contained" disabled={isPending}>
          {isEditing ? "Update" : "Create"}
        </Button>
      </Box>
    </Grid>
  );
}
