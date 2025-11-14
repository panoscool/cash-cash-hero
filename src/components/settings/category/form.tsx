"use client";

import data from "@emoji-mart/data";
import Picker from "@emoji-mart/react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Button,
  Grid,
  MenuItem,
  Popover,
  Typography,
  useColorScheme,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import {
  bindMenu,
  bindTrigger,
  usePopupState,
} from "material-ui-popup-state/hooks";
import { Controller, useForm } from "react-hook-form";
import { InputField } from "@/components/form-fields/input-field";
import { InputSelect } from "@/components/form-fields/input-select";
import { ENTRY_TYPES } from "@/constants";
import { useIsMobile } from "@/hooks/use-breakpoint";
import { useAction } from "@/hooks/use-server-action";
import { CategorySchema, type CategorySchemaType } from "@/lib/schema/category";
import type { TCategory } from "@/lib/types/category";
import { mapCategoryToFormValues } from "@/lib/utils/category";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import {
  createCategoryAction,
  updateCategoryAction,
} from "@/server/actions/category";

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

const INITIAL_VALUES: CategorySchemaType = {
  type: "expense",
  name: "",
  icon: "",
};

type Props = { category?: TCategory; onClose?: () => void };

export function CategoryForm({ category, onClose }: Props) {
  const isMobile = useIsMobile();
  const { mode } = useColorScheme();
  const [isPending, runAction] = useAction();
  const popupState = usePopupState({
    variant: "popover",
    popupId: "emoji-menu",
  });

  const form = useForm<CategorySchemaType>({
    resolver: zodResolver(CategorySchema),
    values: category ? mapCategoryToFormValues(category) : INITIAL_VALUES,
  });

  const isEditing = !!category?.id;

  const onSubmit = (data: CategorySchemaType) => {
    if (isEditing) {
      runAction(updateCategoryAction, [category.id, data], {
        onSuccess: onClose,
        refreshKeys: ["categories"],
      });
    } else {
      runAction(createCategoryAction, [data], {
        onSuccess: onClose,
        refreshKeys: ["categories"],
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
              {ENTRY_TYPES.map((type) => (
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
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 1,
            }}
          >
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
            horizontal: "left",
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
