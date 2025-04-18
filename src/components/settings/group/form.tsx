"use client";

import { InputAutocomplete } from "@/components/form-fields/input-autocomplete";
import { RenderCurrency } from "@/components/form-fields/input-autocomplete-render-option";
import { InputField } from "@/components/form-fields/input-field";
import { InputSelect } from "@/components/form-fields/input-select";
import { InputSwitch } from "@/components/form-fields/input-switch";
import { CURRENCIES, GROUP_TYPES } from "@/lib/constants";
import { GroupSchema, GroupSchemaType } from "@/lib/schema/group";
import { GroupType, TGroup } from "@/lib/types/group";
import { mapGroupToFormValues } from "@/lib/utils/form";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, Grid, MenuItem } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { useActions } from "./use-actions";

type InitValues = {
  name: string;
  type: GroupType;
  currency: string;
  description: string;
  is_active: boolean;
  is_default: boolean;
};

const INITIAL_VALUES: InitValues = {
  name: "",
  type: "personal",
  currency: "AED",
  description: "",
  is_active: true,
  is_default: false,
};

export function GroupForm({ group }: { group?: TGroup }) {
  const { isPending, onSubmitCreate, onSubmitUpdate } = useActions();

  const form = useForm({
    resolver: zodResolver(GroupSchema),
    values: group ? mapGroupToFormValues(group) : INITIAL_VALUES,
  });

  const isEditing = !!group?.id;

  const onSubmit = (data: GroupSchemaType) => {
    if (isEditing) {
      onSubmitUpdate(group.id, data);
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
            <InputAutocomplete
              disableClearable
              value={value}
              options={CURRENCIES}
              inputProps={{
                label: "Currency",
                error: Boolean(formState.errors.currency),
                placeholder: "Select a currency",
              }}
              getOptionLabel={(option) => option.value}
              onChange={(_, newValue) => onChange(newValue?.value)}
              renderOptionComponent={({ option }) => <RenderCurrency option={option} />}
            />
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
        <Button type="submit" variant="contained" disabled={isPending}>
          {isEditing ? "Update" : "Create"}
        </Button>
      </Box>
    </Grid>
  );
}
