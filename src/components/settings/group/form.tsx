"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, Grid, MenuItem, Typography } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { InputAutocomplete } from "@/components/form-fields/input-autocomplete";
import { RenderCurrency } from "@/components/form-fields/input-autocomplete-render-option";
import { InputField } from "@/components/form-fields/input-field";
import { InputSelect } from "@/components/form-fields/input-select";
import { InputSwitch } from "@/components/form-fields/input-switch";
import { CURRENCIES, GROUP_FEATURES, GROUP_TYPES } from "@/constants";
import { useIsMobile } from "@/hooks/use-breakpoint";
import { useAction } from "@/hooks/use-server-action";
import {
  FEATURE_OPTIONS,
  GroupSchema,
  type GroupSchemaType,
} from "@/lib/schema/group";
import type { TGroup } from "@/lib/types/group";
import { mapGroupToFormValues } from "@/lib/utils/group";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { createGroupAction, updateGroupAction } from "@/server/actions/group";

const INITIAL_VALUES: GroupSchemaType = {
  name: "",
  type: "personal",
  currency: "AED",
  description: "",
  features: {
    expenses: true,
    incomes: false,
    balance: false,
  },
  active: true,
};

type Props = { group?: TGroup; onClose?: () => void };

export function GroupForm({ group, onClose }: Props) {
  const isMobile = useIsMobile();
  const [isPending, runAction] = useAction();

  const form = useForm({
    resolver: zodResolver(GroupSchema),
    values: group ? mapGroupToFormValues(group) : INITIAL_VALUES,
  });

  const isEditing = !!group?.id;

  const onSubmit = (data: GroupSchemaType) => {
    if (isEditing) {
      runAction(updateGroupAction, [group.id, data], {
        onSuccess: onClose,
        refreshKeys: ["groups", "group"],
      });
    } else {
      runAction(createGroupAction, [data], {
        onSuccess: onClose,
        refreshKeys: ["groups"],
      });
    }
  };

  return (
    <Grid
      container
      spacing={1}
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
              helperText={formState.errors.name?.message}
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
              renderOptionComponent={({ option }) => (
                <RenderCurrency option={option} />
              )}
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
              placeholder="Add description..."
              error={Boolean(formState.errors.description)}
            />
          )}
        />
      </Grid>

      <Grid size={12}>
        <Controller
          name="active"
          control={form.control}
          render={({ field: { onChange, value } }) => (
            <InputSwitch
              name="active"
              label="Active"
              checked={value}
              onChange={onChange}
            />
          )}
        />
      </Grid>

      <Grid size={12}>
        <Typography variant="h6" sx={{ mt: 1 }}>
          Features
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          Choose which features to enable for this group
        </Typography>

        <Grid container spacing={1}>
          {GROUP_FEATURES.map((feature) => {
            const { disabled, description } = FEATURE_OPTIONS[feature];
            const isDisabled = disabled(form.watch);

            return (
              <Grid key={feature} size={12}>
                <Controller
                  name={`features.${feature}`}
                  control={form.control}
                  render={({ field: { onChange, value }, formState }) => (
                    <InputSwitch
                      name={`features.${feature}`}
                      label={capitalizeFirstLetter(feature)}
                      checked={value}
                      onChange={onChange}
                      disabled={isDisabled}
                      description={description}
                      error={Boolean(formState.errors.features?.[feature])}
                      helperText={formState.errors.features?.[feature]?.message}
                    />
                  )}
                />
              </Grid>
            );
          })}
        </Grid>
      </Grid>

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          flex: 1,
          gap: 1,
          mt: 2,
        }}
      >
        <Button
          type="submit"
          variant="contained"
          fullWidth={isMobile}
          loading={isPending}
        >
          {isEditing ? "Update" : "Create"}
        </Button>
      </Box>
    </Grid>
  );
}
