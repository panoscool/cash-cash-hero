"use client";

import { InputField } from "@/components/input-field";
import { InputSelect } from "@/components/input-select";
import { TRANSACTION_TYPES } from "@/lib/constants";
import { CategorySchema, CategorySchemaType } from "@/lib/schema/category";
import { TCategory } from "@/lib/types/category";
import { ETransactionType } from "@/lib/types/transaction";
import { mapCategoryToFormValues } from "@/lib/utils/form";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import data from "@emoji-mart/data";
import Picker from "@emoji-mart/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, MenuItem, Popover, Typography, useColorScheme } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { styled } from "@mui/material/styles";
import { bindMenu, bindTrigger, usePopupState } from "material-ui-popup-state/hooks";
import { Controller, useForm } from "react-hook-form";
import { useActions } from "./use-actions";

const Icon = styled("span")(({ theme }) => ({
  color: theme.palette.text.primary,
  fontSize: theme.typography.pxToRem(64),
}));

const IconButton = styled("button")(({ theme }) => ({
  width: "100%",
  height: "120px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  cursor: "pointer",
  padding: theme.spacing(1),
  marginTop: theme.spacing(1),
  backgroundColor: theme.palette.divider,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
  transition: theme.transitions.create(["background-color"], {
    duration: theme.transitions.duration.standard,
  }),

  "&:hover": {
    backgroundColor: theme.palette.action.hover,
  },
}));

const INITIAL_VALUES = {
  type: ETransactionType.Expense,
  name: "",
  icon: "",
};

export function CategoryForm({ category }: { category?: TCategory }) {
  const { mode } = useColorScheme();
  const popupState = usePopupState({ variant: "popover", popupId: "emoji-menu" });
  const { isPending, onSubmitCreate, onSubmitUpdate, onDeleteCategory } = useActions(category?.id);

  const form = useForm<CategorySchemaType>({
    resolver: zodResolver(CategorySchema),
    values: category ? mapCategoryToFormValues(category) : INITIAL_VALUES,
  });

  const isEditing = !!category?.id;

  const onSubmit = (data: CategorySchemaType) => {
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
              helperText={formState.errors.name?.message}
            />
          )}
        />
      </Grid>
      <Grid size={12}>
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
              helperText={formState.errors.type?.message}
              renderValue={(value: string) => capitalizeFirstLetter(value)}
            >
              {TRANSACTION_TYPES.map((type) => (
                <MenuItem key={type} value={type}>
                  {capitalizeFirstLetter(type)}
                </MenuItem>
              ))}
            </InputSelect>
          )}
        />
      </Grid>
      <Grid size={12}>
        <IconButton type="button" {...bindTrigger(popupState)}>
          <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 1 }}>
            <Icon>{form.watch("icon") ? form.watch("icon") : "∅"}</Icon>
            <Typography variant="body2" color="text.primary">
              Click to {form.getValues("icon") ? "change" : "select"} icon
            </Typography>
          </Box>
        </IconButton>
        <Popover
          {...bindMenu(popupState)}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "center",
          }}
        >
          <Picker
            data={data}
            perLine={7}
            theme={mode}
            onEmojiSelect={(emoji: { native: string }) => {
              form.setValue("icon", emoji.native);
            }}
          />
        </Popover>
      </Grid>

      <Box sx={{ display: "flex", justifyContent: "flex-end", flex: 1, gap: 1, mt: 2 }}>
        {isEditing && (
          <Button
            type="button"
            color="error"
            variant="outlined"
            disabled={isPending}
            onClick={onDeleteCategory}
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
